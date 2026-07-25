module.exports = {
  apps: [
    {
      name: "mingtai",
      cwd: __dirname,
      script: "dist/index.js",
      interpreter: "node",
      env: {
        NODE_ENV: "production",
        PORT: 3000,
      },
      error_file: "~/.pm2/logs/mingtai-error.log",
      out_file: "~/.pm2/logs/mingtai-out.log",
      merge_logs: true,
      time: true,
      watch: false,
      autorestart: true,
      max_memory_restart: "1G",
    },
  ],
};
