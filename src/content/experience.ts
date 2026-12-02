export type Role = {
  company: string;
  title: string;
  team: string;
  start: string;
  end: string;
  summary: string;
};

/** Roles, newest first. The first one has its own page at `/experience/hubspot`. */
export const roles: Role[] = [
  {
    company: 'HubSpot',
    title: 'TODO: title',
    team: 'TODO: team',
    start: 'TODO',
    end: 'TODO',
    summary: 'TODO: one-line summary',
  },
  {
    company: 'TODO: company',
    title: 'TODO: title',
    team: 'TODO: team',
    start: 'TODO',
    end: 'TODO',
    summary: 'TODO: one-line summary',
  },
];
