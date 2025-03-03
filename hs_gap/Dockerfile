FROM node:22
 
# Set the working directory.
WORKDIR /app
 
# Copy the package.json file.
COPY package*.json ./
 
# Install application dependencies.
RUN npm install --force
 
# Copy the rest of the application files.
COPY . .
 
# Expose the port.
EXPOSE 3000
 
# Run the application.
CMD ["npm", "start", "--", "--host", "0.0.0.0"]