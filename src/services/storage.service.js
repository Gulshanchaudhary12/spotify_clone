const ImageKit = require("@imagekit/nodejs")

const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
})

async function uploadFile(file) {
    try {
        const result = await imagekit.files.upload({
            file: file,
            fileName: "music_" + Date.now(),
            folder: "yt-complete-backend/music"
        })

        return result
    } catch (error) {
        console.log("IMAGEKIT ERROR:", error)
        throw error
    }
}

module.exports = { uploadFile }