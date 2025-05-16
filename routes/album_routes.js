const express = require('express');
const { createAlbumForm, createAlbum, albums, album, addImage, deleteImage, deleteAlbum } = require('../controllers/album.controller');
const router = express.Router();

router.get('/albums/create', createAlbumForm);
router.post('/albums/create', createAlbum);

router.get('/albums', albums);
router.get('/albums/:id', album);
router.post('/albums/:id', addImage);

router.get('/albums/:id/delete', deleteAlbum);
router.get('/albums/:id/delete/:imageIndex', deleteImage);

module.exports = router;