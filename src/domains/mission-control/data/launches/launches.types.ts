export interface Launch {
  fairings: Fairings;
  links: Links;
  static_fire_date_utc: string | null;
  static_fire_date_unix: number | null;
  net: boolean;
  window: number | null;
  rocket: Rocket;
  successful: boolean | null;
  failures: Failure[];
  details: string | null;
  crew: Crew[];
  ships: string[];
  capsules: string[];
  payloads: string[];
  launchpad: string;
  flight_number: number;
  name: string;
  date_utc: string;
  date_unix: number;
  date_local: string;
  date_precision: DatePrecision;
  upcoming: boolean;
  cores: Core[];
  auto_update: boolean;
  tbd: boolean;
  launch_library_id: string | null;
  id: string;
}

export interface Fairings {
  reused: boolean | null;
  recovery_attempt: boolean | null;
  recovered: boolean | null;
  ships: string[];
}

export interface Links {
  patch: Patch;
  reddit: Reddit;
  flickr: Flickr;
  presskit: string | null;
  webcast: string | null;
  youtube_id: string | null;
  article: string | null;
  wikipedia: string | null;
}

export interface Patch {
  small: string | null;
  large: string | null;
}

export interface Reddit {
  campaign: string | null;
  launch: string | null;
  media: string | null;
  recovery: string | null;
}

export interface Flickr {
  small: string[];
  original: string[];
}

export interface Failure {
  time: number;
  altitude: number | null;
  reason: string;
}

export interface Core {
  core: string | null;
  flight: number | null;
  gridfins: boolean | null;
  legs: boolean | null;
  reused: boolean | null;
  landing_attempt: boolean | null;
  landing_success: boolean | null;
  landing_type: string | null;
  landpad: string | null;
}

export type DatePrecision = 'hour' | 'day' | 'month' | 'year';

export interface Crew {
  crew: CrewMember;
  role: string;
}

export interface CrewMember {
  id: string;
  name: string;
  agency: string;
  image: string;
  wikipedia: string;
}

export interface Rocket {
  id: string;
  name: string;
}

export interface LaunchQueryResponse {
  docs: Launch[];
}

export interface ListLaunch {
  id: string;
  name: string;
  dateUtc: string;
  success: boolean | null;
  details: string | null;
  crew: Crew[];
  patch: string | null;
  image: string | null;
  rocketName: string;
}

export type QueryFilter = 'all' | 'successful' | 'failed' | 'crew' | 'favorites';
