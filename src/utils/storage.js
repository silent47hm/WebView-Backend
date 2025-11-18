const { bucket } = require("../config/firebase");

exports.uploadToStorage = async (buffer, destination, contentType) => {
  const file = bucket.file(destination);

  await file.save(buffer, {
    metadata: { contentType },
    resumable: false
  });

  const publicUrl = `https://storage.googleapis.com/${bucket.name}/${destination}`;
  return publicUrl;
};
