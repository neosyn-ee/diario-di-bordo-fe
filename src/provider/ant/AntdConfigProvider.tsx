import { ConfigProvider } from 'antd';
import itIT from 'antd/locale/it_IT';

import theme from './theme/themeConfig';
import { AntdRegistry } from '@ant-design/nextjs-registry';

export default function AntdConfigProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AntdRegistry>
      <ConfigProvider theme={theme} locale={itIT}>
        {children}
      </ConfigProvider>
    </AntdRegistry>
  );
}