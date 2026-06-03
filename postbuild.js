const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const distFolder = path.join(__dirname, 'dist', 'sigde');
const webInfFolder = path.join(distFolder, 'WEB-INF');
const webXmlPath = path.join(webInfFolder, 'web.xml');

const webXmlContent = `<?xml version="1.0" encoding="UTF-8"?>
<web-app xmlns="http://xmlns.jcp.org/xml/ns/javaee"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://xmlns.jcp.org/xml/ns/javaee
                             http://xmlns.jcp.org/xml/ns/javaee/web-app_3_1.xsd"
         version="3.1">

    <display-name>sigde</display-name>

    <!-- Permite que Angular Router maneje las rutas -->
    <error-page>
        <error-code>404</error-code>
        <location>/index.html</location>
    </error-page>

</web-app>
`;

// 1. Crear WEB-INF si no existe
if (!fs.existsSync(webInfFolder)) {
    fs.mkdirSync(webInfFolder, { recursive: true });
}

// 2. Crear web.xml
fs.writeFileSync(webXmlPath, webXmlContent, 'utf8');

// 3. Crear el WAR
try {
    execSync('jar -cvf sigde.war *', {
        cwd: distFolder,
        stdio: 'inherit'
    });
    console.log('Archivo sigde.war creado correctamente');
} catch (error) {
    console.error('Error al crear el WAR', error);
}
