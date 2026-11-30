import {useCallback, useEffect, useState} from 'react';
import PropTypes from 'prop-types';
import {useLike} from '../hooks/apiHooks';
import {useUserContext} from '../hooks/contextHooks';

const Likes = ({mediaId}) => {
  const {user} = useUserContext();
  const {postLike, deleteLike, getLikeCountByMediaId, getLikeByUser} =
    useLike();
  const [likeCount, setLikeCount] = useState(0);
  const [userLike, setUserLike] = useState(null);
  const [loadedKey, setLoadedKey] = useState(null);
  const [loadErrorKey, setLoadErrorKey] = useState(null);
  const [retryCount, setRetryCount] = useState(0);
  const [isUpdating, setIsUpdating] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const requestKey = `${mediaId}:${user?.user_id ?? 'anonymous'}`;
  const isLoading = loadedKey !== requestKey && loadErrorKey !== requestKey;
  const hasLoadError = loadErrorKey === requestKey;
  const currentUserLike = loadedKey === requestKey ? userLike : null;

  const loadLikes = useCallback(async () => {
    const token = localStorage.getItem('token');
    const [countResult, currentUserLike] = await Promise.all([
      getLikeCountByMediaId(mediaId),
      user && token
        ? getLikeByUser(mediaId, token)
        : Promise.resolve(null),
    ]);

    return {
      count: countResult.count,
      userLike: currentUserLike,
    };
  }, [getLikeByUser, getLikeCountByMediaId, mediaId, user]);

  useEffect(() => {
    let isActive = true;

    loadLikes()
      .then(({count, userLike: currentUserLike}) => {
        if (isActive) {
          setLikeCount(count);
          setUserLike(currentUserLike);
          setLoadedKey(requestKey);
          setLoadErrorKey(null);
          setErrorMessage('');
        }
      })
      .catch((error) => {
        if (isActive) {
          setLoadErrorKey(requestKey);
          setErrorMessage(
            error instanceof Error ? error.message : 'Failed to load likes.',
          );
        }
      });

    return () => {
      isActive = false;
    };
  }, [loadLikes, requestKey, retryCount]);

  const handleLikeClick = async () => {
    const token = localStorage.getItem('token');
    if (!user || !token || isLoading || hasLoadError || isUpdating) {
      return;
    }

    setIsUpdating(true);
    setErrorMessage('');

    try {
      if (currentUserLike) {
        await deleteLike(currentUserLike.like_id, token);
      } else {
        await postLike(mediaId, token);
      }

      const {count, userLike: updatedUserLike} = await loadLikes();
      setLikeCount(count);
      setUserLike(updatedUserLike);
      setLoadedKey(requestKey);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Failed to update like.',
      );
    } finally {
      setIsUpdating(false);
    }
  };

  const retryLoadingLikes = () => {
    setLoadErrorKey(null);
    setErrorMessage('');
    setRetryCount((count) => count + 1);
  };

  return (
    <div className="my-4 flex flex-wrap items-center gap-3">
      <button
        className="rounded-md border border-slate-300 bg-white px-3 py-2 text-blue-700 hover:bg-slate-100 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
        type="button"
        onClick={handleLikeClick}
        disabled={!user || isLoading || hasLoadError || isUpdating}
        aria-pressed={Boolean(currentUserLike)}
      >
        {currentUserLike ? '♥ Liked' : '♡ Like'}
      </button>
      <span aria-live="polite">
        {likeCount} {likeCount === 1 ? 'like' : 'likes'}
      </span>
      {errorMessage && (
        <p className="w-full text-sm text-red-700" role="alert">
          {errorMessage}
        </p>
      )}
      {hasLoadError && (
        <button
          className="text-sm text-blue-700 underline"
          type="button"
          onClick={retryLoadingLikes}
        >
          Retry loading likes
        </button>
      )}
    </div>
  );
};

Likes.propTypes = {
  mediaId: PropTypes.number.isRequired,
};

export default Likes;
