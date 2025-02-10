FROM paas-harbor.mychery.com/asdwjl/nginx:latest
RUN mkdir -p /www/wwwroot/chery-design/dist
RUN chmod 755 /www/wwwroot/chery-design/dist
COPY dist /www/wwwroot/chery-design/dist


