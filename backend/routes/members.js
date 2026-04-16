const express = require('express');
const router = express.Router();
const protect = require('../middleware/auth');
const {
  getMembersPublic,
  getMemberPublic,
  getMembersPrivate,
  getMembersTrash,
  getMemberPrivate,
  createMember,
  updateMember,
  toggleMemberStatus,
  softDeleteMember,
  restoreMember
} = require('../controllers/memberController');

/* PRIVATE trước */
router.get('/private', protect, getMembersPrivate);
router.get('/private/trash', protect, getMembersTrash);
router.get('/private/:id', protect, getMemberPrivate);
router.post('/private', protect, createMember);
router.put('/private/:id', protect, updateMember);
router.put('/private/:id/toggle', protect, toggleMemberStatus);
router.delete('/private/:id', protect, softDeleteMember);
router.put('/private/:id/restore', protect, restoreMember);

/* PUBLIC */
router.get('/', getMembersPublic);
router.get('/:id', getMemberPublic);

module.exports = router;