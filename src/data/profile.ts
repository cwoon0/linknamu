// 보여주기용 더미 값입니다. 나중에 진짜 내용으로 교체하세요.
export const profile = {
  name: "홍길동",
  bio: "세계 최강 바이브코더",
  // public/profile.svg 는 더미 사진입니다. 진짜 사진은 public/profile.jpg 로 넣고 경로를 바꾸세요.
  image: "/profile.svg",
};

// 한 줄 소개 아래에 표시되는 음악 칸 (클릭하면 유튜브로 이동)
export const music = {
  title: "노래 제목",
  artist: "아티스트 이름",
  url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
};

export type LinkItem = { id: string; title: string; url: string };

export const links: LinkItem[] = [
  { id: "instagram", title: "Instagram", url: "https://instagram.com" },
  { id: "blog", title: "Blog", url: "https://velog.io" },
  { id: "github", title: "GitHub", url: "https://github.com" },
];
