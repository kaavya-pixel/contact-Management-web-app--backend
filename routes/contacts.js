const express = require('express');
const { body } = require('express-validator');
const {
  getContacts,
  getContact,
  createContact,
  updateContact,
  deleteContact
} = require('../controllers/contactController');

const router = express.Router();

 const contactValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ max: 50 })
    .withMessage('Name cannot exceed 50 characters'),
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please enter a valid email'),
  body('phone')
    .matches(/^[0-9]{10,15}$/)
    .withMessage('Please enter a valid phone number (10-15 digits)'),
  body('address')
    .optional()
    .isLength({ max: 200 })
    .withMessage('Address cannot exceed 200 characters'),
  body('company')
    .optional()
    .isLength({ max: 50 })
    .withMessage('Company name cannot exceed 50 characters'),
  body('notes')
    .optional()
    .isLength({ max: 500 })
    .withMessage('Notes cannot exceed 500 characters')
];

router
  .route('/')
  .get(getContacts)
  .post(contactValidation, createContact);

router
  .route('/:id')
  .get(getContact)
  .put(contactValidation, updateContact)
  .delete(deleteContact);

module.exports = router;
