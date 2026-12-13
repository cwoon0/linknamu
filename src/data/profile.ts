// 보여주기용 더미 값입니다. 나중에 진짜 내용으로 교체하세요.
export const profile = {
  name: "최운영",
  bio: "경북의대 학생회장 | 요즘에는 데스크테리어에 관심이 많아요",
  image: "/profile.jpeg",
};

// 한 줄 소개 아래에 표시되는 음악 칸 (클릭하면 유튜브로 이동)
export const music = {
  title: "Down",
  artist: "O3ohn",
  url: "https://www.youtube.com/watch?v=7DOJoxqSP7o",
};

export type LinkItem = { id: string; title: string; url: string };

export const links: LinkItem[] = [
  { id: "instagram", title: "Instagram", url: "https://instagram.com/woon___0" },
  { id: "blog", title: "Blog", url: "https://blog.naver.com/cwoon0" },
  { id: "email", title: "Email", url: "mailto:cwoon099@gmail.com" },
];
