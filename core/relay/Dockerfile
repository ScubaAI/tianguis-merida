FROM alpine:3.19

# Install dependencies
RUN apk add --no-cache \
    build-base \
    cmake \
    git \
    libevent-dev \
    openssl-dev \
    zlib-dev \
    lmdb-dev \
    flatbuffers-dev \
    libuv-dev \
    curl

# Clone and build strfry
WORKDIR /tmp
RUN git clone https://github.com/hoytech/strfry.git && \
    cd strfry && \
    git submodule update --init && \
    make

# Create relay user
RUN adduser -D -s /bin/sh relay

# Create directories
RUN mkdir -p /var/lib/relay/db /var/log/relay && \
    chown -R relay:relay /var/lib/relay /var/log/relay

# Copy binary
RUN cp /tmp/strfry/strfry /usr/local/bin/ && \
    chmod +x /usr/local/bin/strfry

# Copy config
COPY config.toml /etc/relay/config.toml

# Clean up
RUN rm -rf /tmp/strfry

# Expose port
EXPOSE 8080

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
    CMD curl -f http://localhost:8080 || exit 1

# Switch to relay user
USER relay

# Start relay
CMD ["strfry", "relay", "--config", "/etc/relay/config.toml"]
