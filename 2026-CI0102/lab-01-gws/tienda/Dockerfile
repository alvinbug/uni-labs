FROM httpd:alpine

RUN sed -i \
    -e 's/#LoadModule rewrite_module/LoadModule rewrite_module/' \
    -e 's/#LoadModule headers_module/LoadModule headers_module/' \
    -e 's/AllowOverride None/AllowOverride All/' \
    conf/httpd.conf

COPY index.html  /usr/local/apache2/htdocs/
COPY style.css   /usr/local/apache2/htdocs/
COPY script.js   /usr/local/apache2/htdocs/
COPY .htaccess   /usr/local/apache2/htdocs/

EXPOSE 80

CMD ["httpd-foreground"]
