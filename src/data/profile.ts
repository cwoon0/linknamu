export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** 프로필 사진 경로 (public/ 아래 파일 또는 외부 URL). 비우면 이니셜 표시 */
  image?: string;
  links: LinkItem[];
};

export const profile: Profile = {
  name: "홍길동",
  bio: "세계 최강 바이브코더",
  image: "",
  links: [
    { id: "instagram", title: "Instagram", url: "https://www.instagram.com" },
    { id: "blog", title: "블로그", url: "https://velog.io" },
    { id: "github", title: "GitHub", url: "https://github.com" },
  ],
};
