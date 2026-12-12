import { assetPath } from '@/lib/assetPath';

export default function DemoNotice() {
  return (
    <div className="demo-notice shrink-0 relative z-40" role="note">
      <div className="demo-notice-inner">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath('/images/NK.svg')}
          alt="NK làm web"
          width={42}
          height={20}
          className="demo-notice-logo"
        />
        <span>
          Đây là trang web mẫu — nội dung không có thực và là sản phẩm của{' '}
          <a
            href="https://lop-gio.nklamweb.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="demo-notice-link"
          >
            <strong>NK làm web</strong>
          </a>
          .
        </span>
      </div>
    </div>
  );
}
