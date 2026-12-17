export interface OnchainTipLog {
  id: string;
  senderAddress: string;
  amount: string;
  token: 'USDC' | 'USDT';
  txHash: string;
  createdAt: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string; // 한두 줄(140자 이내) 요약만 허용
  category: '개발툴' | '오픈소스' | '유틸리티' | '창작';
  websiteUrl: string;
  walletAddress: string;
  network: 'Base' | 'Polygon' | 'Arbitrum';
  updatedAt: string;
  supporterCount: number;
  totalUsd: number;
  logs: OnchainTipLog[];
}

export const DUMMY_PROJECTS: Project[] = [
  {
    slug: 'webdoc3-editor',
    title: 'Doc3 웹 워드프로세서',
    tagline: '설치 없이 브라우저에서 HWP·DOCX·ODT를 바로 편집하는 초경량 문서 도구입니다.',
    category: '유틸리티',
    websiteUrl: 'https://webdoc3.vercel.app',
    walletAddress: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
    network: 'Base',
    updatedAt: '방금 전 업데이트',
    supporterCount: 48,
    totalUsd: 312,
    logs: [
      {
        id: 'tx1',
        senderAddress: '0x9a21...4f10',
        amount: '5',
        token: 'USDC',
        txHash: '0x8a91c4e2...3f2b',
        createdAt: '12분 전',
      },
      {
        id: 'tx2',
        senderAddress: '0x44b8...91d2',
        amount: '15',
        token: 'USDC',
        txHash: '0x4c107b9a...9e1a',
        createdAt: '2시간 전',
      },
      {
        id: 'tx3',
        senderAddress: '0x12f0...88c3',
        amount: '3',
        token: 'USDT',
        txHash: '0x19f42d11...7d0c',
        createdAt: '어제',
      },
    ],
  },
  {
    slug: 'tinysheet-grid',
    title: 'TinySheet 초경량 스프레드시트',
    tagline: '수식 계산과 CSV 대용량 처리를 0.2초 만에 여는 데스크톱 미니 시트입니다.',
    category: '개발툴',
    websiteUrl: 'https://github.com/matthewb2/tinysheet',
    walletAddress: '0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC',
    network: 'Polygon',
    updatedAt: '2시간 전 업데이트',
    supporterCount: 29,
    totalUsd: 185,
    logs: [
      {
        id: 'tx4',
        senderAddress: '0x7c31...20a5',
        amount: '10',
        token: 'USDC',
        txHash: '0x72b19a04...11a9',
        createdAt: '3시간 전',
      },
      {
        id: 'tx5',
        senderAddress: '0x5e89...77b1',
        amount: '3',
        token: 'USDC',
        txHash: '0x99d23f81...4c8e',
        createdAt: '1일 전',
      },
    ],
  },
  {
    slug: 'hangul-bitmap-font',
    title: '한글 16x16 비트맵 폰트 & 조합 엔진',
    tagline: '임베디드·레트로 OS 개발자를 위한 퍼블릭 도메인 한글 출력 라이브러리입니다.',
    category: '오픈소스',
    websiteUrl: 'https://github.com/example/hangul-16x16',
    walletAddress: '0x90F79bf6EB2c4f870365E785982E1f101E93b906',
    network: 'Base',
    updatedAt: '1일 전 업데이트',
    supporterCount: 64,
    totalUsd: 490,
    logs: [
      {
        id: 'tx6',
        senderAddress: '0x31d4...62e9',
        amount: '20',
        token: 'USDC',
        txHash: '0x5e120c77...88b4',
        createdAt: '5시간 전',
      },
    ],
  },
  {
    slug: 'local-sql-viewer',
    title: 'SnapSQL 멀티 DB 경량 클라이언트',
    tagline: 'PostgreSQL·MariaDB·H2를 한 창에서 빠르게 조회하는 무설치 GUI 툴입니다.',
    category: '개발툴',
    websiteUrl: 'https://github.com/matthewb2/snapsql',
    walletAddress: '0x15d34AAf54267DB7D7c367839AAf71A00a2C6A65',
    network: 'Arbitrum',
    updatedAt: '3일 전 업데이트',
    supporterCount: 19,
    totalUsd: 110,
    logs: [
      {
        id: 'tx7',
        senderAddress: '0x88a2...19f4',
        amount: '5',
        token: 'USDT',
        txHash: '0x3a77e102...6f12',
        createdAt: '2일 전',
      },
    ],
  },
];
