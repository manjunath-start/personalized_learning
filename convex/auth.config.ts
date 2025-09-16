const authConfig = {
  providers: [
    {
      domain: process.env.KINDE_DOMAIN || "https://autonomouslearning.kinde.com",
      applicationID: process.env.KINDE_APPLICATION_ID || "64f8c1b36e5c4a0eb03c8a2b2d8ff43d",
    },
  ]
};

export default authConfig;