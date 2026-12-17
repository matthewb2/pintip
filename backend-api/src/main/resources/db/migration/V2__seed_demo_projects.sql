INSERT INTO projects (slug, title, tagline, category, website_url, wallet_address, network, created_at, updated_at)
VALUES
    ('webdoc3-editor', 'Doc3 웹 워드프로세서', '설치 없이 브라우저에서 HWP·DOCX·ODT를 바로 편집하는 초경량 문서 도구입니다.', 'UTILITY', 'https://webdoc3.vercel.app', '0x71C7656EC7ab88b098defB751B7401B5f6d8976F', 'BASE', NOW() - INTERVAL '2 hours', NOW() - INTERVAL '10 minutes'),
    ('tinysheet-grid', 'TinySheet 초경량 스프레드시트', '수식 계산과 CSV 대용량 처리를 0.2초 만에 여는 데스크톱 미니 시트입니다.', 'DEVTOOL', 'https://github.com/matthewb2/tinysheet', '0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC', 'POLYGON', NOW() - INTERVAL '1 day', NOW() - INTERVAL '2 hours'),
    ('hangul-bitmap-font', '한글 16x16 비트맵 폰트 & 조합 엔진', '임베디드·레트로 OS 개발자를 위한 퍼블릭 도메인 한글 출력 라이브러리입니다.', 'OPENSOURCE', 'https://github.com/example/hangul-16x16', '0x90F79bf6EB2c4f870365E785982E1f101E93b906', 'BASE', NOW() - INTERVAL '2 days', NOW() - INTERVAL '1 day'),
    ('local-sql-viewer', 'SnapSQL 멀티 DB 경량 클라이언트', 'PostgreSQL·MariaDB·H2를 한 창에서 빠르게 조회하는 무설치 GUI 툴입니다.', 'DEVTOOL', 'https://github.com/matthewb2/snapsql', '0x15d34AAf54267DB7D7c367839AAf71A00a2C6A65', 'ARBITRUM', NOW() - INTERVAL '4 days', NOW() - INTERVAL '3 days');

INSERT INTO tip_transactions (project_id, sender_address, amount, token, tx_hash, network, created_at)
SELECT p.id, v.sender_address, v.amount, v.token, v.tx_hash, v.network, v.created_at
FROM (VALUES
    ('webdoc3-editor', '0x9a21...4f10', 5.000000000000000000, 'USDC', '0x8a91c4e23f2b0000000000000000000000000001', 'BASE', NOW() - INTERVAL '12 minutes'),
    ('webdoc3-editor', '0x44b8...91d2', 15.000000000000000000, 'USDC', '0x4c107b9a9e1a0000000000000000000000000002', 'BASE', NOW() - INTERVAL '2 hours'),
    ('webdoc3-editor', '0x12f0...88c3', 3.000000000000000000, 'USDT', '0x19f42d117d0c0000000000000000000000000003', 'BASE', NOW() - INTERVAL '1 day'),
    ('tinysheet-grid', '0x7c31...20a5', 10.000000000000000000, 'USDC', '0x72b19a0411a90000000000000000000000000004', 'POLYGON', NOW() - INTERVAL '3 hours'),
    ('tinysheet-grid', '0x5e89...77b1', 3.000000000000000000, 'USDC', '0x99d23f814c8e0000000000000000000000000005', 'POLYGON', NOW() - INTERVAL '1 day'),
    ('hangul-bitmap-font', '0x31d4...62e9', 20.000000000000000000, 'USDC', '0x5e120c7788b40000000000000000000000000006', 'BASE', NOW() - INTERVAL '5 hours'),
    ('local-sql-viewer', '0x88a2...19f4', 5.000000000000000000, 'USDT', '0x3a77e1026f120000000000000000000000000007', 'ARBITRUM', NOW() - INTERVAL '2 days')
) AS v(project_slug, sender_address, amount, token, tx_hash, network, created_at)
JOIN projects p ON p.slug = v.project_slug;
