export interface Option {
    id: number,
    name: string,
}

export interface Dictionaries {
    categories: Option[];
    brands: Option[];
    collections: Option[];
    sex: Option[];
    seasons: Option[];
    events: Option[];
}