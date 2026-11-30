import {useEffect, useState} from 'react';
import {useNavigate} from 'react-router';
import {useFile, useMedia} from '../hooks/apiHooks';
import useForm from '../hooks/formHooks';

const initValues = {
  title: '',
  description: '',
};

const Upload = () => {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const {postFile} = useFile();
  const {postMedia} = useMedia();
  const navigate = useNavigate();

  const doUpload = async (inputs) => {
    setErrorMessage('');
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('You must be logged in to upload media.');
      }
      if (!file) {
        throw new Error('Choose an image or video to upload.');
      }

      const uploadedFile = await postFile(file, token);
      await postMedia(uploadedFile, inputs, token);
      navigate('/');
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Failed to upload media.',
      );
    }
  };

  const {inputs, handleInputChange, handleSubmit} = useForm(
    doUpload,
    initValues,
  );

  const handleFileChange = (event) => {
    const selectedFile = event.target.files?.[0] ?? null;
    setFile(selectedFile);
    setPreviewUrl(selectedFile ? URL.createObjectURL(selectedFile) : '');
  };

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  return (
    <section>
      <h1>Upload</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Title</label>
          <input
            name="title"
            type="text"
            id="title"
            value={inputs.title}
            onChange={handleInputChange}
            required
          />
        </div>
        <div>
          <label htmlFor="description">Description</label>
          <textarea
            name="description"
            rows={5}
            id="description"
            value={inputs.description}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label htmlFor="file">File</label>
          <input
            name="file"
            type="file"
            id="file"
            accept="image/*,video/*"
            onChange={handleFileChange}
            required
          />
        </div>
        {file?.type.startsWith('image/') && previewUrl && (
          <img src={previewUrl} alt="Selected file preview" width="200" />
        )}
        {file?.type.startsWith('video/') && previewUrl && (
          <video src={previewUrl} controls width="200">
            Video preview is not supported by this browser.
          </video>
        )}
        {errorMessage && <p role="alert">{errorMessage}</p>}
        <button
          type="submit"
          disabled={!file || inputs.title.trim().length <= 3}
        >
          Upload
        </button>
      </form>
    </section>
  );
};

export default Upload;
