export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 아래 이미지 경로 (예: "/profile.jpg"). 없으면 새싹 그림을 표시합니다. */
  image?: string;
  links: LinkItem[];
};

// 이름, 소개, 링크는 이 파일에서 수정하세요.
export const profile: Profile = {
  name: "상남자",
  bio: "프로그래밍 새싹이",
  // TODO: 아래 url을 본인의 주소로 바꾸세요.
  links: [
    { id: "github", title: "GitHub", url: "https://github.com" },
    { id: "blog", title: "블로그", url: "https://blog.naver.com" },
    { id: "instagram", title: "Instagram", url: "https://www.instagram.com" },
  ],
};
