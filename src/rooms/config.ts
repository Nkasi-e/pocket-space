export type RoomId = 'launch' | 'planets' | 'stars' | 'beyond'

export const ROOM_ORDER: RoomId[] = [
  'launch',
  'planets',
  'stars',
  'beyond',
]

export const ROOM_TITLES: Record<RoomId, string> = {
  launch: 'Launch',
  planets: 'Planets',
  stars: 'Stars',
  beyond: 'Beyond',
}

export const ROOM_X_OFFSET = 8
