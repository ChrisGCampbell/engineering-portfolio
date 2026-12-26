const React = require("react");

exports.onRenderBody = ({ setHeadComponents }) => {
  setHeadComponents([
    <link key="icon-ico" rel="icon" href="/favicon.ico?v=2" sizes="16x16 32x32 48x48" />,
    <link key="icon-svg" rel="icon" type="image/svg+xml" href="/c-monogram.svg?v=2" sizes="any" />,
  ]);
};
