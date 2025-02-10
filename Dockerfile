FROM paas-harbor.mychery.com/asdwjl/nginx:latest
RUN mkdir -m 755 /www/wwwroot/chery-design/dist
COPY dist /www/wwwroot/chery-design/dist


