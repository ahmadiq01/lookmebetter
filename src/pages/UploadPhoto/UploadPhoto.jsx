import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './UploadPhoto.css';
import ProgressNavbar from '../../components/ProgressNavbar/ProgressNavbar.jsx';
import MagicStick from '../../assets/Vector.svg';
import Button from '../../components/Button/Button.jsx';
import Modal from './UploadPhotoModal';
import { useSelector, useDispatch } from 'react-redux';
import { setUploadedFiles, setPreviewUrls } from '../../store/photoUploadSlice';

// Placeholder images (replace with actual assets as needed)
import req1 from '../../assets/20250204_215734 1.svg';
import req2 from '../../assets/20250204_215910 1.svg';
import req3 from '../../assets/20250302_031914 1.svg';
import req4 from '../../assets/20250302_033455 1.svg';
import res1 from '../../assets/Frame 1321314284 1.svg';
import res2 from '../../assets/Frame 1321314285.svg';
import res3 from '../../assets/Frame 1321314286.svg';
import res4 from '../../assets/Frame 1321314288.svg';

const photoRequirements = [
  { label: 'Looking front', img: req1 },
  { label: 'Even lighting', img: req2 },
  { label: 'Direct eye contact', img: req3 },
  { label: 'Relaxed pose', img: req4 },
];

const photoRestrictions = [
  { label: 'Face turned away', img: res1 },
  { label: 'Uneven lighting', img: res2 },
  { label: 'Blurry', img: res3 },
  { label: 'Sunglasses', img: res4 },
];

function UploadPhoto() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  const fromBuyPackage = location.state?.fromBuyPackage;
  const uploadedFiles = useSelector(state => state.photoUpload.uploadedFiles);
  const previewUrls = useSelector(state => state.photoUpload.previewUrls);
  const [modalOpen, setModalOpen] = React.useState(false);

  useEffect(() => {
    if (!uploadedFiles || uploadedFiles.length === 0) {
      dispatch(setPreviewUrls([]));
      return;
    }
    const urls = uploadedFiles.map(file => URL.createObjectURL(file));
    dispatch(setPreviewUrls(urls));
    return () => {
      urls.forEach(url => URL.revokeObjectURL(url));
    };
  }, [uploadedFiles, dispatch]);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files).slice(0, 6); // Max 6 files
    dispatch(setUploadedFiles(files));
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files).slice(0, 6);
    dispatch(setUploadedFiles(files));
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  return (
    <div style={{margin: '32px 70px'}}>
      <ProgressNavbar currentStep={3} totalSteps={5} />
      <div className="upload-photo-section">
        <div className="glow-wrapper">
          <div className="gradient-glow"></div>
          <div className="glow-text">
            <div className='header-row'>
              <Button
                label={<><span style={{marginRight: '8px'}}>&#8592;</span>Back</>}
                onClick={() => navigate('/choose-style')}
                variant="secondary"
              />
              <h1><img src={MagicStick} alt="Classic" /> Headshot Generator</h1>
              <span></span>
            </div>
            <h2>Upload Your Photos</h2>
            <p>Share 3–6 clear, natural photos without filters or accessories. The better the images, the better your headshots!</p>
          </div>
        </div>
        <div className="upload-photo-content">
          <div className="photo-guidelines">
            <div className="photo-guideline-block requirements">
              <div className="guideline-title success">✓ Photo Requirements</div>
              <div className="guideline-cards">
                {photoRequirements.map((req, idx) => (
                  <div className="guideline-card" key={idx}>
                    <img src={req.img} alt={req.label} />
                    <span>{req.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="photo-guideline-block restrictions">
              <div className="guideline-title error">✗ Photo Restrictions</div>
              <div className="guideline-cards">
                {photoRestrictions.map((res, idx) => (
                  <div className="guideline-card" key={idx}>
                    <img src={res.img} alt={res.label} />
                    <span>{res.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="upload-area-block">
            <div className="upload-area-header">
              <span className="upload-area-title">
                <img src={MagicStick} alt="Upload" style={{marginRight: 8}} /> Upload Your Photos
              </span>
              <div className="upload-area-desc">
                Please upload 3 to 6 clear photos that meet our guidelines —good lighting, no filters, and a plain background help us create the best headshots for you.
              </div>
            </div>
            <div
              className="upload-drop-area"
              onDrop={handleDrop}
              onDragOver={handleDragOver}
            >
              <input
                type="file"
                accept="image/jpeg,image/png,image/heic"
                multiple
                onChange={handleFileChange}
                id="upload-photo-input"
                style={{ display: 'none' }}
              />
              {uploadedFiles.length === 0 ? (
                <>
                  <label htmlFor="upload-photo-input" className="upload-photo-btn">
                    <span role="img" aria-label="upload">☁️</span> Upload Photos
                  </label>
                  <div className="upload-photo-or">or <span className="upload-photo-drag">drag and drop</span> them here</div>
                  <div className="upload-photo-types">JPG, PNG, and HEIC file formats up to 10MB each.</div>
                </>
              ) : (
                <div className="uploaded-preview-grid">
                  {uploadedFiles.map((file, idx) => (
                    <div key={idx} className="uploaded-preview-item">
                      {previewUrls[idx] && <img src={previewUrls[idx]} alt={file.name} />}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
        {uploadedFiles.length > 0 ? (<Button
          label="Submit For Magic"
          onClick={() => {
            if (fromBuyPackage) {
              navigate('/order-confirm');
            } else {
              setModalOpen(true);
            }
          }}
        />):(<></>)}
      </div>
      {/* Modal overlay */}
      {modalOpen && <Modal onClose={() => setModalOpen(false)} />}
    </div>
  );
}

export default UploadPhoto; 