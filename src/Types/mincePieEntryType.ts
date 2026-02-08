export interface MincePieEntry {
  manufacturer: string;
  modelName: string;
  upVotes: number;
  downVotes: number;
}

export interface VoteRequest {
  manufacturer: string;
  modelName: string;
  positive: boolean;
}