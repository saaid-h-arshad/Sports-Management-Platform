export interface League {
  id: string
  name: string
}

export interface Team {
  id: string
  name: string
  leagueId: string
}

export interface Player {
  id: string
  name: string
  position: string | null
  teamId: string | null
}

export interface Match {
  id: string
  homeTeamId: string
  awayTeamId: string
  totalPasses: number | null
  date?: string
  status?: string
}

export interface SelectOption {
  value: string | number
  label: string
}

export interface PositionOption {
  value: string
  label: string
}

// Form data types for create/edit forms
export interface TeamFormData {
  name: string
  leagueId: string | ''
}

export interface PlayerFormData {
  name: string
  position: string
  teamId: string | null
}

export interface MatchFormData {
  homeTeamId: string | ''
  awayTeamId: string | ''
  totalPasses: number | null
}
