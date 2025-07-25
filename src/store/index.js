import { configureStore } from '@reduxjs/toolkit';
import photoUploadReducer from './photoUploadSlice';

const store = configureStore({
  reducer: {
    photoUpload: photoUploadReducer,
  },
});

export default store; 