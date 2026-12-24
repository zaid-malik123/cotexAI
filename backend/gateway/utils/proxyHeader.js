import proxy from "express-http-proxy";

export const setProxyHeaders = (serviceUrl) => {
  return proxy(serviceUrl, {
    proxyReqOptDecorator: (proxyReqOpt, req) => {
      if (req.user) {
        proxyReqOpt.headers["x-userId"] = req.user.userId;
      }

      return proxyReqOpt;
    },
  });
};