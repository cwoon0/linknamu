export type LinkItem = {
  id: string;
  title: string;
  url: string;
  /** 제목 앞에 표시할 아이콘 (이모지 대신 SVG 로고) */
  icon?: "instagram" | "blog" | "mailbox";
};

export type Profile = {
  name: string;
  bio: string;
  /** 프로필 사진 경로 (public/ 아래 파일 또는 외부 URL). 비우면 이니셜 표시 */
  image?: string;
  links: LinkItem[];
};

export const profile: Profile = {
  name: "최운영",
  bio: "경북의대 4대 학생회장 | AI 개발도 열심히 배워요",
  image: "/profile.png",
  links: [
    { id: "instagram", title: "Instagram", url: "https://instagram.com/woon___0", icon: "instagram" },
    { id: "blog", title: "블로그", url: "https://blog.naver.com/cwoon0", icon: "blog" },
    { id: "email", title: "이메일", url: "mailto:cwoon099@gmail.com", icon: "mailbox" },
  ],
};
