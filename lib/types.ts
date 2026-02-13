export type Invite = {
  id: string;
  inviter_id: string;
  slug: string;
  valentine_name: string;
  message: string | null;
  accepted: boolean;
  accepted_at: string | null;
  created_at: string;
};
