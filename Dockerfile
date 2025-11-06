# Development Stage
FROM node:22-alpine
 
# Set base working directory
WORKDIR /app
 
COPY . .
# Install frontend dependencies and rebuild bcrypt
RUN npm install --force
 
# Expose necessary ports
EXPOSE 4300
# Start frontend services sequentially
CMD ["sh", "-c", "npx ng serve --host 0.0.0.0 --port 4300"]