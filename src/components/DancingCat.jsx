import '../styles/animations.css';

const CAT_IMAGE_URL = 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Cat_August_2010-4.jpg/400px-Cat_August_2010-4.jpg';

function DancingCat({ isPlaying }) {
  return (
    <div className="dancing-cat-wrapper">
      <div className={`cat-stage ${isPlaying ? 'dancing' : 'idle'}`}>
        <div className="cat-body-container">
          <div className="cat-shadow" />
          <img
            src={CAT_IMAGE_URL}
            alt="춤추는 고양이"
            className="cat-image"
            draggable={false}
          />
        </div>
        <div className="music-notes" aria-hidden="true">
          <span className="note note-1">♪</span>
          <span className="note note-2">♫</span>
          <span className="note note-3">♩</span>
          <span className="note note-4">♬</span>
        </div>
      </div>
    </div>
  );
}

export default DancingCat;
