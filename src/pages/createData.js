import React, { useState } from 'react';
import supabase from '../supabaseClient';

function CreateData() {
  const [title, setTitle] = useState('');
  const [level, setLevel] = useState('');
  const [name, setName] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [category, setCategory] = useState('Junior Coder');
  const [link, setLink] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');



  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccessMessage('');

    try {
      let imageUrl = '';const handleImageUpload = async () => {
  // 512 KB = 512 * 1024 bytes
  const MAX_SIZE = 512 * 1024;

  if (!imageFile) {
    throw new Error('No image file selected.');
  }

  if (imageFile.size > MAX_SIZE) {
    throw new Error('Image size exceeds 512 KB. Please choose a smaller image.');
  }

  const fileExt = imageFile.name.split('.').pop();
  const fileName = `${Date.now()}.${fileExt}`;
  const filePath = `${fileName}`;

  const { data, error } = await supabase.storage
    .from('projectimage')
    .upload(filePath, imageFile);

  if (error) {
    throw new Error('Image upload failed: ' + error.message);
  }

  const { data: publicUrlData } = supabase.storage
    .from('projectimage')
    .getPublicUrl(filePath);

  return publicUrlData.publicUrl;
};

      if (imageFile) {
        imageUrl = await handleImageUpload();
      }

      const { error } = await supabase.from('students_portofolio').insert([
        {
          title,
          level,
          name,
          image_url: imageUrl,
          category,
          link,
          year: 2025,
        },
      ]);

      if (error) throw new Error(error.message);

      setSuccessMessage('🎉 Data has been successfully created!');
      setTitle('');
      setLevel('');
      setName('');
      setImageFile(null);
      
      setCategory('Junior Coder');
      setLink('');
    } catch (err) {
      setError('❌ ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container my-5">
      <div className="text-center mb-4">
        <h1 className="fw-bold" style={{ color: '#09b114' }}>Create Portfolio Entry</h1>
        <p className="text-muted">Fill out the form below to add a new student project</p>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}
      {successMessage && <div className="alert alert-success">{successMessage}</div>}

      <form onSubmit={handleSubmit} className="shadow p-4 rounded bg-light">
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label fw-semibold">Name</label>
            <input
              type="text"
              className="form-control"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label fw-semibold">Level</label>
            <input
              type="text"
              className="form-control"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label fw-semibold">Title</label>
            <input
              type="text"
              className="form-control"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label fw-semibold">Category</label>
            <select
              className="form-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            >
              <option>Junior Coder</option>
              <option>Code Adventure</option>
              <option>Python Developer</option>
              <option>Software Engineer</option>
              <option>AI Engineer</option>
              <option>Coding Camp</option>
              <option>Design Camp</option>
            </select>
          </div>

          <div className="col-md-6">
            <label className="form-label fw-semibold">Project Image</label>
            <input
              type="file"
              className="form-control"
              accept="image/*"
              onChange={(e) => setImageFile(e.target.files[0])}
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label fw-semibold">Project Link</label>
            <input
              type="url"
              className="form-control"
              value={link}
              onChange={(e) => setLink(e.target.value)}
            />
          </div>
        </div>

        <div className="text-center mt-4">
          <button
            type="submit"
            className="btn"
            style={{
              backgroundColor: '#09b114',
              color: '#fff',
              padding: '10px 30px',
              fontWeight: 'bold',
              borderRadius: '8px',
            }}
            disabled={loading}
          >
            {loading ? 'Submitting...' : 'Submit'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateData;
