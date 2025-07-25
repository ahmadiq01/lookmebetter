import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  uploadedFiles: [],
  previewUrls: [],
};

const photoUploadSlice = createSlice({
  name: 'photoUpload',
  initialState,
  reducers: {
    setUploadedFiles(state, action) {
      state.uploadedFiles = action.payload;
    },
    setPreviewUrls(state, action) {
      state.previewUrls = action.payload;
    },
    resetPhotoUpload(state) {
      state.uploadedFiles = [];
      state.previewUrls = [];
    },
  },
});

export const { setUploadedFiles, setPreviewUrls, resetPhotoUpload } = photoUploadSlice.actions;
export default photoUploadSlice.reducer; 