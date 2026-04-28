const Media = require('../models/media.model');
const extend = require('lodash/extend');
const { getErrorMessage } = require('../helpers/dbErrorHandler');
const { IncomingForm } = require('formidable');
const fs = require('fs');
const path = require('path');

const uploadDir = path.join(process.cwd(), 'media-uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

const create = (req, res, next) => {
  const form = new IncomingForm({
    keepExtensions: true,
    uploadDir: uploadDir
  });

  form.parse(req, async (err, fields, files) => {
    if (err) {
      return res.status(400).json({
        error: "Video could not be uploaded"
      });
    }

    let media = new Media(fields);
    media.postedBy = req.profile;

    if (files.video) {
       // Support for formidable v3 arrays
      const videoFile = Array.isArray(files.video) ? files.video[0] : files.video;
      media.video = videoFile.newFilename; // assuming new formidable format
    } else {
      return res.status(400).json({ error: "No video file provided" });
    }

    try {
      let result = await media.save();
      res.status(200).json({ message: "Video uploaded successfully!", media: result });
    } catch (dbErr) {
      // Clean up the uploaded file if db save fails
      if (files.video) {
        const videoFile = Array.isArray(files.video) ? files.video[0] : files.video;
        fs.unlinkSync(videoFile.filepath);
      }
      return res.status(400).json({
        error: getErrorMessage(dbErr)
      });
    }
  });
};

const mediaByID = async (req, res, next, id) => {
  try {
    let media = await Media.findById(id).populate('postedBy', '_id name').exec();
    if (!media)
      return res.status(400).json({
        error: "Media not found"
      });
    req.media = media;
    next();
  } catch (err) {
    return res.status(400).json({
      error: "Could not retrieve media"
    });
  }
};

const video = (req, res) => {
  if (!req.media || !req.media.video) {
    return res.status(404).json({ error: "Video not found" });
  }

  const videoPath = path.join(uploadDir, req.media.video);
  
  if(!fs.existsSync(videoPath)){
    return res.status(404).json({ error: "Video file is missing on server" });
  }

  const stat = fs.statSync(videoPath);
  const fileSize = stat.size;
  const range = req.headers.range;

  if (range) {
    const parts = range.replace(/bytes=/, "").split("-");
    const start = parseInt(parts[0], 10);
    const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;

    const chunksize = (end - start) + 1;
    const file = fs.createReadStream(videoPath, { start, end });
    const head = {
      'Content-Range': `bytes ${start}-${end}/${fileSize}`,
      'Accept-Ranges': 'bytes',
      'Content-Length': chunksize,
      'Content-Type': 'video/mp4',
    };

    res.writeHead(206, head);
    file.pipe(res);
  } else {
    const head = {
      'Content-Length': fileSize,
      'Content-Type': 'video/mp4',
    };
    res.writeHead(200, head);
    fs.createReadStream(videoPath).pipe(res);
  }
};

const listPopular = async (req, res) => {
  try {
    let media = await Media.find()
      .populate('postedBy', '_id name')
      .sort('-views')
      .limit(9)
      .exec();
    res.json(media);
  } catch (err) {
    return res.status(400).json({
      error: getErrorMessage(err)
    });
  }
};

const listRelated = async (req, res) => {
  try {
    let media = await Media.find({
      _id: { $ne: req.media._id },
      genre: req.media.genre
    })
      .limit(4)
      .populate('postedBy', '_id name')
      .exec();
    res.json(media);
  } catch (err) {
    return res.status(400).json({
      error: getErrorMessage(err)
    });
  }
};

const listByUser = async (req, res) => {
  try {
    let media = await Media.find({ postedBy: req.profile._id })
      .populate('postedBy', '_id name')
      .sort('-created')
      .exec();
    res.json(media);
  } catch (err) {
    return res.status(400).json({
      error: getErrorMessage(err)
    });
  }
};

const read = (req, res) => {
  return res.json(req.media);
};

const incrementViews = async (req, res, next) => {
  try {
    await Media.findByIdAndUpdate(req.media._id, { $inc: { views: 1 } }, { new: true }).exec();
    next();
  } catch (err) {
    return res.status(400).json({
      error: getErrorMessage(err)
    });
  }
};

const update = async (req, res) => {
  try {
    let media = req.media;
    media = extend(media, req.body);
    media.updated = Date.now();
    await media.save();
    res.json(media);
  } catch (err) {
    return res.status(400).json({
      error: getErrorMessage(err)
    });
  }
};

const isPoster = (req, res, next) => {
  let isPoster = req.media && req.auth && req.media.postedBy._id == req.auth._id;
  if (!isPoster) {
    return res.status(403).json({
      error: "User is not authorized"
    });
  }
  next();
};

const remove = async (req, res) => {
  try {
    let media = req.media;
    let deletedMedia = await media.deleteOne();
    
    // delete video file also
    const videoPath = path.join(uploadDir, media.video);
    if(fs.existsSync(videoPath)) {
        fs.unlinkSync(videoPath);
    }
    
    res.json(deletedMedia);
  } catch (err) {
    return res.status(400).json({
      error: getErrorMessage(err)
    });
  }
};

module.exports = {
  create,
  mediaByID,
  video,
  listPopular,
  listRelated,
  listByUser,
  read,
  incrementViews,
  update,
  isPoster,
  remove
};
