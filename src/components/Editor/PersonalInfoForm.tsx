import React, { useRef } from 'react';
import { useResume } from '../../context/ResumeContext';
import { User, Mail, Phone, Globe, MapPin, Code, Link2, Image, Trash2 } from 'lucide-react';

export const PersonalInfoForm: React.FC = () => {
  const { resumeData, updatePersonalInfo } = useResume();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const info = resumeData.personalInfo;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    updatePersonalInfo({ [name]: value });
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updatePersonalInfo({ photo: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = () => {
    updatePersonalInfo({ photo: '' });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '0.5rem' }}>
      {/* Profile Photo Upload */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
        <div 
          style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            backgroundColor: 'var(--bg-input)',
            border: '2px dashed var(--border-color)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            position: 'relative',
            cursor: 'pointer',
          }}
          onClick={() => fileInputRef.current?.click()}
        >
          {info.photo ? (
            <img src={info.photo} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <Image size={24} style={{ color: 'var(--text-muted)' }} />
          )}
        </div>
        <div>
          <button className="btn btn-secondary" style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }} onClick={() => fileInputRef.current?.click()}>
            Upload Photo
          </button>
          {info.photo && (
            <button 
              className="btn btn-danger btn-icon" 
              style={{ marginLeft: '0.5rem', width: '32px', height: '32px' }} 
              onClick={removePhoto}
              title="Remove Photo"
            >
              <Trash2 size={14} />
            </button>
          )}
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>PNG, JPG, max 1MB. Fits best in Creative/Modern layouts.</p>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handlePhotoUpload} 
            accept="image/*" 
            style={{ display: 'none' }} 
          />
        </div>
      </div>

      <div className="row">
        <div className="form-group">
          <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <User size={14} /> Full Name
          </label>
          <input 
            type="text" 
            name="name" 
            value={info.name} 
            onChange={handleChange} 
            placeholder="e.g. John Doe" 
            className="form-input" 
          />
        </div>
        <div className="form-group">
          <label className="form-label">Professional Title</label>
          <input 
            type="text" 
            name="title" 
            value={info.title} 
            onChange={handleChange} 
            placeholder="e.g. Product Designer" 
            className="form-input" 
          />
        </div>
      </div>

      <div className="row">
        <div className="form-group">
          <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <Mail size={14} /> Email Address
          </label>
          <input 
            type="email" 
            name="email" 
            value={info.email} 
            onChange={handleChange} 
            placeholder="e.g. email@domain.com" 
            className="form-input" 
          />
        </div>
        <div className="form-group">
          <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <Phone size={14} /> Phone Number
          </label>
          <input 
            type="tel" 
            name="phone" 
            value={info.phone} 
            onChange={handleChange} 
            placeholder="e.g. +1 (555) 123-4567" 
            className="form-input" 
          />
        </div>
      </div>

      <div className="row">
        <div className="form-group">
          <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <MapPin size={14} /> Location / Address
          </label>
          <input 
            type="text" 
            name="address" 
            value={info.address} 
            onChange={handleChange} 
            placeholder="e.g. New York, NY" 
            className="form-input" 
          />
        </div>
        <div className="form-group">
          <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <Globe size={14} /> Website URL
          </label>
          <input 
            type="text" 
            name="website" 
            value={info.website} 
            onChange={handleChange} 
            placeholder="e.g. portfolio.com" 
            className="form-input" 
          />
        </div>
      </div>

      <div className="row">
        <div className="form-group">
          <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <Code size={14} /> GitHub Profile
          </label>
          <input 
            type="text" 
            name="github" 
            value={info.github} 
            onChange={handleChange} 
            placeholder="e.g. github.com/user" 
            className="form-input" 
          />
        </div>
        <div className="form-group">
          <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <Link2 size={14} /> LinkedIn Profile
          </label>
          <input 
            type="text" 
            name="linkedin" 
            value={info.linkedin} 
            onChange={handleChange} 
            placeholder="e.g. linkedin.com/in/user" 
            className="form-input" 
          />
        </div>
      </div>
    </div>
  );
};
