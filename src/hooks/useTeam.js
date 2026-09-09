import { useEffect, useState } from 'react';

export const TEAM_JSON_URL = 'https://team.rajexim.co.in/team.json';
export const MD_IMAGE_URL = 'https://team.rajexim.co.in/images/kt-rajan.webp';

export function normalizeMember(member) {
  return {
    ...member,
    role: member.designation || member.role,
    photo: member.image || member.photo,
    featured: member.order === 1 || member.featured === true,
  };
}

export function useTeam({ fallback = [], skipDesignations = [] } = {}) {
  const [team, setTeam] = useState(() =>
    fallback
      .filter((member) => member.active !== false)
      .filter((member) => !skipDesignations.includes(member.designation || member.role))
      .map(normalizeMember)
  );
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    let cancelled = false;

    fetch(TEAM_JSON_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`Team JSON ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        const members = (data.team || [])
          .filter((member) => member.active)
          .filter((member) => !skipDesignations.includes(member.designation))
          .sort((a, b) => a.order - b.order)
          .map(normalizeMember);

        if (!members.length) throw new Error('Empty team roster');
        setTeam(members);
        setStatus('ready');
      })
      .catch((error) => {
        if (cancelled) return;
        console.error('Team loading error:', error);
        setTeam(
          fallback
            .filter((member) => member.active !== false)
            .filter((member) => !skipDesignations.includes(member.designation || member.role))
            .map(normalizeMember)
        );
        setStatus('error');
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { team, status };
}
