# Stage 1: Build frontend assets
FROM node:18 as node_assets

WORKDIR /app
COPY . .
RUN npm install
RUN npm run build

# Stage 2: Setup PHP environment
FROM php:8.3-fpm

# Install system dependencies
RUN apt-get update && apt-get install -y \
    git \
    curl \
    libpng-dev \
    libonig-dev \
    libxml2-dev \
    zip \
    unzip \
    nginx \
    supervisor

# Install PHP extensions
RUN docker-php-ext-install \
    pdo_mysql \
    mbstring \
    exif \
    pcntl \
    bcmath \
    gd

# Get latest Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Create app user
RUN groupadd -g 1000 www
RUN useradd -u 1000 -ms /bin/bash -g www www

# Copy application code
WORKDIR /var/www
COPY . .

# Copy frontend assets from node_assets stage
COPY --from=node_assets /app/public /var/www/public

# Copy nginx config
COPY docker/nginx/nginx.conf /etc/nginx/sites-enabled/default

# Test nginx config
RUN nginx -t

# Copy php-fpm config
COPY docker/php/www.conf /usr/local/etc/php-fpm.d/www.conf

# Copy supervisor config
COPY docker/supervisord.conf /etc/supervisor/conf.d/supervisord.conf

# Install composer dependencies
RUN composer install --optimize-autoloader --no-dev

# Change ownership
RUN chown -R www:www /var/www

# Expose port and set user
EXPOSE 8080
USER www

# Start supervisord
CMD ["/usr/bin/supervisord", "-c", "/etc/supervisor/conf.d/supervisord.conf"]
