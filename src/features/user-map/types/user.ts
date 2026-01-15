export type User = {
  id: string | number;
  name: string;
  interest?: string;
  lat: number;
  lng: number;
};

export type RawUser = {
  id?: number | string;

  name?: string | null;

  lat?: number | string | null;
  lng?: number | string | null;
  lon?: number | string | null;
  long?: number | string | null;
  latitude?: number | string | null;
  longitude?: number | string | null;

  interests?: string[] | null;
  interest?: string[] | null;
};
