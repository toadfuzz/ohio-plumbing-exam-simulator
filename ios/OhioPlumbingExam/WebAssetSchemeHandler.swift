import Foundation
import UniformTypeIdentifiers
import WebKit

/// Serves offline bundled web assets from `Bundle.main/www` over `ohio-app://app/...`
/// with strict path traversal protection and explicit MIME types.
final class WebAssetSchemeHandler: NSObject, WKURLSchemeHandler {

    static let scheme = "ohio-app"
    static let host = "app"
    static let entryURLString = "ohio-app://app/index.html"

    private let wwwRootURL: URL
    private let wwwRootPrefix: String
    private let taskLock = NSLock()
    private var stoppedTaskIDs = Set<ObjectIdentifier>()

    override init() {
        let candidateRoot = Bundle.main.url(forResource: "www", withExtension: nil)
            ?? (Bundle.main.resourceURL ?? Bundle.main.bundleURL)
                .appendingPathComponent("www", isDirectory: true)
        let resolvedRoot = candidateRoot.standardizedFileURL.resolvingSymlinksInPath()
        self.wwwRootURL = resolvedRoot
        self.wwwRootPrefix = resolvedRoot.path.hasSuffix("/")
            ? resolvedRoot.path
            : resolvedRoot.path + "/"
        super.init()
    }

    func webView(_ webView: WKWebView, start urlSchemeTask: WKURLSchemeTask) {
        let taskID = ObjectIdentifier(urlSchemeTask as AnyObject)
        clearStoppedFlag(for: taskID)

        guard let url = urlSchemeTask.request.url,
              url.scheme?.lowercased() == Self.scheme,
              url.host?.lowercased() == Self.host else {
            sendEmptyResponse(to: urlSchemeTask, taskID: taskID, url: urlSchemeTask.request.url, statusCode: 403)
            return
        }

        guard let targetURL = resolveBundledFileURL(for: url) else {
            let statusCode = isTraversalAttempt(url.path) ? 403 : 404
            sendEmptyResponse(to: urlSchemeTask, taskID: taskID, url: url, statusCode: statusCode)
            return
        }

        do {
            let data = try Data(contentsOf: targetURL, options: [.mappedIfSafe])
            let mimeType = Self.mimeType(forPathExtension: targetURL.pathExtension)
            let contentTypeHeader = Self.isTextBasedMime(mimeType)
                ? "\(mimeType); charset=utf-8"
                : mimeType

            let headers: [String: String] = [
                "Content-Type": contentTypeHeader,
                "Content-Length": "\(data.count)",
                "Cache-Control": "no-cache",
                "X-Content-Type-Options": "nosniff"
            ]

            guard let response = HTTPURLResponse(
                url: url,
                statusCode: 200,
                httpVersion: "HTTP/1.1",
                headerFields: headers
            ) else {
                finishWithError(urlSchemeTask, taskID: taskID, error: URLError(.cannotDecodeRawData))
                return
            }

            guard !isStopped(taskID) else {
                clearStoppedFlag(for: taskID)
                return
            }
            urlSchemeTask.didReceive(response)

            guard !isStopped(taskID) else {
                clearStoppedFlag(for: taskID)
                return
            }
            urlSchemeTask.didReceive(data)

            guard !isStopped(taskID) else {
                clearStoppedFlag(for: taskID)
                return
            }
            urlSchemeTask.didFinish()
            clearStoppedFlag(for: taskID)
        } catch {
            finishWithError(urlSchemeTask, taskID: taskID, error: error)
        }
    }

    func webView(_ webView: WKWebView, stop urlSchemeTask: WKURLSchemeTask) {
        let taskID = ObjectIdentifier(urlSchemeTask as AnyObject)
        taskLock.lock()
        stoppedTaskIDs.insert(taskID)
        taskLock.unlock()
    }

    // MARK: - Path Resolution & Security

    private func isTraversalAttempt(_ rawPath: String) -> Bool {
        if rawPath.contains("\0") || rawPath.contains("\\") {
            return true
        }
        let segments = rawPath.split(separator: "/", omittingEmptySubsequences: true)
        return segments.contains { $0 == "." || $0 == ".." }
    }

    private func resolveBundledFileURL(for url: URL) -> URL? {
        let rawPath = url.path
        if isTraversalAttempt(rawPath) {
            return nil
        }

        let segments = rawPath.split(separator: "/", omittingEmptySubsequences: true)
        let relativePath = segments.isEmpty ? "index.html" : segments.joined(separator: "/")

        var candidate = wwwRootURL
            .appendingPathComponent(relativePath, isDirectory: false)
            .standardizedFileURL
            .resolvingSymlinksInPath()

        guard isInsideWWWRoot(candidate) else {
            return nil
        }

        var isDirectory: ObjCBool = false
        guard FileManager.default.fileExists(atPath: candidate.path, isDirectory: &isDirectory) else {
            return nil
        }

        if isDirectory.boolValue {
            candidate = candidate
                .appendingPathComponent("index.html", isDirectory: false)
                .standardizedFileURL
                .resolvingSymlinksInPath()
            guard isInsideWWWRoot(candidate) else {
                return nil
            }
            var nestedIsDirectory: ObjCBool = false
            guard FileManager.default.fileExists(atPath: candidate.path, isDirectory: &nestedIsDirectory),
                  !nestedIsDirectory.boolValue else {
                return nil
            }
        }

        return candidate
    }

    private func isInsideWWWRoot(_ candidate: URL) -> Bool {
        return candidate.path.hasPrefix(wwwRootPrefix)
    }

    // MARK: - Task Helpers

    private func isStopped(_ taskID: ObjectIdentifier) -> Bool {
        taskLock.lock()
        let stopped = stoppedTaskIDs.contains(taskID)
        taskLock.unlock()
        return stopped
    }

    private func clearStoppedFlag(for taskID: ObjectIdentifier) {
        taskLock.lock()
        stoppedTaskIDs.remove(taskID)
        taskLock.unlock()
    }

    private func sendEmptyResponse(
        to task: WKURLSchemeTask,
        taskID: ObjectIdentifier,
        url: URL?,
        statusCode: Int
    ) {
        guard !isStopped(taskID) else {
            clearStoppedFlag(for: taskID)
            return
        }
        let fallbackURL = url ?? URL(string: Self.entryURLString)!
        if let response = HTTPURLResponse(
            url: fallbackURL,
            statusCode: statusCode,
            httpVersion: "HTTP/1.1",
            headerFields: [
                "Content-Type": "text/plain; charset=utf-8",
                "Content-Length": "0"
            ]
        ) {
            task.didReceive(response)
            if !isStopped(taskID) {
                task.didReceive(Data())
            }
            if !isStopped(taskID) {
                task.didFinish()
            }
        } else {
            task.didFailWithError(URLError(.fileDoesNotExist))
        }
        clearStoppedFlag(for: taskID)
    }

    private func finishWithError(
        _ task: WKURLSchemeTask,
        taskID: ObjectIdentifier,
        error: Error
    ) {
        if !isStopped(taskID) {
            task.didFailWithError(error)
        }
        clearStoppedFlag(for: taskID)
    }

    // MARK: - MIME Types

    private static func mimeType(forPathExtension ext: String) -> String {
        switch ext.lowercased() {
        case "html", "htm":
            return "text/html"
        case "css":
            return "text/css"
        case "js", "mjs":
            return "application/javascript"
        case "json":
            return "application/json"
        case "webmanifest":
            return "application/manifest+json"
        case "svg":
            return "image/svg+xml"
        case "png":
            return "image/png"
        case "jpg", "jpeg":
            return "image/jpeg"
        case "gif":
            return "image/gif"
        case "webp":
            return "image/webp"
        case "ico":
            return "image/x-icon"
        case "woff":
            return "font/woff"
        case "woff2":
            return "font/woff2"
        case "ttf":
            return "font/ttf"
        case "otf":
            return "font/otf"
        case "txt":
            return "text/plain"
        case "xml":
            return "application/xml"
        default:
            if let utType = UTType(filenameExtension: ext),
               let preferred = utType.preferredMIMEType {
                return preferred
            }
            return "application/octet-stream"
        }
    }

    private static func isTextBasedMime(_ mime: String) -> Bool {
        return mime.hasPrefix("text/")
            || mime == "application/javascript"
            || mime == "application/json"
            || mime == "application/manifest+json"
            || mime == "image/svg+xml"
            || mime == "application/xml"
    }
}
