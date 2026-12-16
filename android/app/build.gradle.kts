import java.util.Properties

plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

val keystorePropertiesFile = rootProject.file("keystore/keystore.properties")
val keystoreProperties = Properties().apply {
    if (keystorePropertiesFile.exists()) {
        keystorePropertiesFile.inputStream().use { load(it) }
    }
}

android {
    namespace = "com.ohio.plumbing.examsimulator"
    compileSdk = 36
    buildToolsVersion = "36.0.0"

    defaultConfig {
        applicationId = "com.ohio.plumbing.examsimulator"
        minSdk = 24
        targetSdk = 35
        versionCode = 2
        versionName = "2.0.0"
    }

    signingConfigs {
        getByName("debug") {
            enableV1Signing = true
            enableV2Signing = true
            enableV3Signing = true
        }
        create("release") {
            val storeFilePath = keystoreProperties.getProperty("storeFile")
                ?: "../keystore/ohio-plumbing-release.jks"
            storeFile = file(storeFilePath)
            storePassword = keystoreProperties.getProperty("storePassword")
                ?: "ohio-plumbing-local-release"
            keyAlias = keystoreProperties.getProperty("keyAlias")
                ?: "ohio-plumbing-key"
            keyPassword = keystoreProperties.getProperty("keyPassword")
                ?: "ohio-plumbing-local-release"
            enableV1Signing = true
            enableV2Signing = true
            enableV3Signing = true
        }
    }

    buildTypes {
        debug {
            isMinifyEnabled = false
        }
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            signingConfig = signingConfigs.getByName("release")
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    kotlinOptions {
        jvmTarget = "17"
    }

    androidResources {
        noCompress += listOf("html", "css", "js", "json", "svg")
    }
}

val webSrcDir = rootProject.layout.projectDirectory.dir("../src")
val webAssetsDir = layout.projectDirectory.dir("src/main/assets/www")

val syncWebAssets by tasks.registering(Sync::class) {
    from(webSrcDir) {
        exclude("**/*.map", "**/.DS_Store", "**/Thumbs.db")
    }
    into(webAssetsDir)
}

tasks.named("preBuild") {
    dependsOn(syncWebAssets)
}

dependencies {
    implementation("androidx.core:core-ktx:1.13.1")
    implementation("androidx.appcompat:appcompat:1.6.1")
    implementation("androidx.activity:activity-ktx:1.8.0")
    implementation("com.google.android.material:material:1.10.0")
    implementation("androidx.webkit:webkit:1.12.1")
}
