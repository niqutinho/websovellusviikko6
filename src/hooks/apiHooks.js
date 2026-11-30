import {useCallback, useEffect, useState} from 'react';
import {useNavigate} from 'react-router';
import {fetchData} from '../utils/fetchData';

const useMedia = () => {
  const [mediaArray, setMediaArray] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const getMedia = async () => {
      try {
        const media = await fetchData(
          `${import.meta.env.VITE_MEDIA_API}/media`,
        );
        const mediaWithUsernames = await Promise.all(
          media.map(async (item) => {
            const user = await fetchData(
              `${import.meta.env.VITE_AUTH_API}/users/${item.user_id}`,
            );
            return {...item, username: user.username};
          }),
        );

        setMediaArray(mediaWithUsernames);
      } catch (error) {
        console.error('Failed to fetch media:', error);
      }
    };

    getMedia();
  }, []);

  const postMedia = async (file, inputs, token) => {
    const mediaData = {
      filename: file.filename,
      filesize: file.filesize,
      media_type: file.media_type,
      title: inputs.title,
      description: inputs.description,
    };

    return fetchData(`${import.meta.env.VITE_MEDIA_API}/media`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(mediaData),
    });
  };

  const deleteMedia = async (mediaId, token) => {
    const result = await fetchData(
      `${import.meta.env.VITE_MEDIA_API}/media/${mediaId}`,
      {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    navigate(0);
    return result;
  };

  const modifyMedia = async (mediaId, inputs, token) => {
    const result = await fetchData(
      `${import.meta.env.VITE_MEDIA_API}/media/${mediaId}`,
      {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(inputs),
      },
    );
    navigate(0);
    return result;
  };

  return {mediaArray, postMedia, deleteMedia, modifyMedia};
};

const useLike = () => {
  const postLike = useCallback(async (mediaId, token) => {
    return fetchData(`${import.meta.env.VITE_MEDIA_API}/likes`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({media_id: mediaId}),
    });
  }, []);

  const deleteLike = useCallback(async (likeId, token) => {
    return fetchData(`${import.meta.env.VITE_MEDIA_API}/likes/${likeId}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }, []);

  const getLikeCountByMediaId = useCallback(async (mediaId) => {
    try {
      return await fetchData(
        `${import.meta.env.VITE_MEDIA_API}/likes/count/${mediaId}`,
      );
    } catch (error) {
      if (error instanceof Error && error.message === 'No likes found') {
        return {count: 0};
      }

      throw error;
    }
  }, []);

  const getLikeByUser = useCallback(async (mediaId, token) => {
    try {
      return await fetchData(
        `${import.meta.env.VITE_MEDIA_API}/likes/bymedia/user/${mediaId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
    } catch (error) {
      if (error instanceof Error && error.message === 'Like not found') {
        return null;
      }

      throw error;
    }
  }, []);

  return {postLike, deleteLike, getLikeCountByMediaId, getLikeByUser};
};

const useFile = () => {
  const postFile = async (file, token) => {
    const formData = new FormData();
    formData.append('file', file);

    return fetchData(`${import.meta.env.VITE_UPLOAD_SERVER}/upload`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });
  };

  return {postFile};
};

const useAuthentication = () => {
  const postLogin = useCallback(async (inputs) => {
    const fetchOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(inputs),
    };

    return fetchData(
      `${import.meta.env.VITE_AUTH_API}/auth/login`,
      fetchOptions,
    );
  }, []);

  return {postLogin};
};

const useUser = () => {
  const getUserByToken = useCallback(async (token) => {
    return fetchData(`${import.meta.env.VITE_AUTH_API}/users/token`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }, []);

  const postUser = useCallback(async (inputs) => {
    return fetchData(`${import.meta.env.VITE_AUTH_API}/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(inputs),
    });
  }, []);

  return {getUserByToken, postUser};
};

export {useAuthentication, useFile, useLike, useMedia, useUser};
