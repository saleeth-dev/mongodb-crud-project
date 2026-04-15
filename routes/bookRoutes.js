const express = require('express');
const router = express.Router();

const Book = require('../models/bookModel');

router.get('/', async(req, res) => {
    try {
        const books = await Book.find({});
        res.json({ books});
    } catch (error) {
        return res.status(500).json({message: "Server Error"});
    }
});

router.get('/:bookId', async(req, res) => {
    console.log(req.params.bookId);
    try {
         const book = await Book.findById(req.params.bookId);
         res.json({ book});
    } catch (error) {
        console.log(error);
        return res.json({message: 'Error'}); 
    }
});

router.post('/', async(req, res) => {
    console.log(req.body);
    try {
        const book = await Book.create(req.body);
        res.json({book: book});

    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Server Error"});
    }
})

router.put('/:bookId', async (req, res) => {
    console.log(req.params.bookId);
    try {
        const book = await Book.findByIdAndUpdate(req.params.bookId,req.body, {new: true});
        res.json({ book});
    } catch (error) {
        console.log(error);
        return res.json({message: 'Error'}); 
    }
});

router.delete('/:bookId', async (req, res) => {
    try {
        const book = await Book.findByIdAndDelete(req.params.bookId);
        res.json({ message: "Book deleted successfully", book });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Error deleting book' });
    }
});


module.exports = router;