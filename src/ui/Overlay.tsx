import { useEffect, useState } from 'react'
import { ROOM_ORDER, ROOM_TITLES, type RoomId } from '../rooms/config'
import { ROOM_CONTENT } from '../rooms/content'

type OverlayProps = {
  activeRoom: RoomId | null
  onSelectRoom: (room: RoomId | null) => void
}

export function Overlay({ activeRoom, onSelectRoom }: OverlayProps) {
  const activeContent = activeRoom ? ROOM_CONTENT[activeRoom] : null
  const [showStory, setShowStory] = useState(true)

  useEffect(() => {
    if (window.innerWidth < 768) {
      setShowStory(false)
    }
  }, [])

  return (
    <div className="ui-overlay">
      <div className="ui-topline">
        <div className="ui-brand">Pocket Space Museum</div>
        <div className="ui-mode">
          {activeRoom ? `Chapter: ${ROOM_TITLES[activeRoom]}` : 'Free explore'}
        </div>
      </div>

      <div className="ui-rail">
        {ROOM_ORDER.map((roomId) => (
          <button
            key={roomId}
            className={`ui-room-pill${
              activeRoom === roomId ? ' ui-room-pill--active' : ''
            }`}
            type="button"
            onClick={() => onSelectRoom(roomId)}
          >
            <span className="ui-room-pill__index">{ROOM_ORDER.indexOf(roomId) + 1}</span>
            <span>{ROOM_TITLES[roomId]}</span>
          </button>
        ))}
      </div>

      {showStory && (
        <div className="ui-story">
          {activeContent ? (
            <>
              <div className="ui-story__kicker">{activeContent.tag}</div>
              <h2 className="ui-story__headline">{activeContent.headline}</h2>
              <p className="ui-story__text">{activeContent.summary}</p>
              <p className="ui-story__learn">
                <strong>Learn:</strong> {activeContent.learn}
              </p>
              <p className="ui-story__fact">
                <strong>Fun fact:</strong> {activeContent.funFact}
              </p>
              <p className="ui-story__prompt">{activeContent.prompt}</p>
            </>
          ) : (
            <p className="ui-story__hint">
              Click any chapter to start the story. This space is designed to
              be playful, calm, and easy to learn from.
            </p>
          )}
        </div>
      )}

      <div className="ui-story-controls">
        {!showStory && (
          <button
            className="ui-show-story"
            type="button"
            onClick={() => setShowStory(true)}
          >
            Show story
          </button>
        )}
        {activeRoom && (
          <button
            className="ui-clear-focus"
            type="button"
            onClick={() => {
              onSelectRoom(null)
              setShowStory(false)
            }}
          >
            Back to free explore
          </button>
        )}
      </div>
    </div>
  )
}

