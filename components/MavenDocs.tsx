
import React from 'react';

const MavenDocs: React.FC = () => {
  const settingsXml = `
<settings xmlns="http://maven.apache.org/SETTINGS/1.0.0"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:schemaLocation="http://maven.apache.org/SETTINGS/1.0.0
                      http://maven.apache.org/xsd/settings-1.0.0.xsd">

  <activeProfiles>
    <activeProfile>github</activeProfile>
  </activeProfiles>

  <profiles>
    <profile>
      <id>github</id>
      <repositories>
        <repository>
          <id>central</id>
          <url>https://repo1.maven.org/maven2</url>
        </repository>
        <repository>
          <id>github</id>
          <url>https://maven.pkg.github.com/thiagoborello/bienestar-y-luz</url>
          <snapshots>
            <enabled>true</enabled>
          </snapshots>
        </repository>
      </repositories>
    </profile>
  </profiles>

  <servers>
    <server>
      <id>github</id>
      <username>thiagoborello</username>
      <password>TU_GITHUB_TOKEN</password>
    </server>
  </servers>
</settings>`;

  return (
    <section id="dev-docs" className="py-24 bg-[#f4f1eb] border-t border-[#a6844a]/20">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-[#a6844a] font-bold tracking-widest uppercase text-sm block mb-2">Administración</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#2d2a26] mb-6">Configuración de GitHub Packages</h2>
          <div className="w-16 h-1 bg-[#529E00]/40 mx-auto rounded-full" />
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8 border border-[#a6844a]/10">
          <div className="prose prose-spa max-w-none text-[#2d2a26]/80">
            <h3 className="text-xl font-bold text-[#2d2a26] mb-4">Guía para Publicación con Maven</h3>
            <p className="mb-6 leading-relaxed">
              Para publicar este sitio en el repositorio de <strong>thiagoborello</strong>, configura tu archivo 
              <code className="bg-[#529E00]/10 px-2 py-0.5 rounded text-[#529E00]">~/.m2/settings.xml</code> con el siguiente bloque.
            </p>

            <div className="relative group mb-8">
              <div className="absolute -top-4 left-6 bg-[#529E00] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                settings.xml
              </div>
              <pre className="bg-[#2d2a26] text-gray-300 p-6 rounded-2xl overflow-x-auto text-sm leading-relaxed shadow-inner">
                <code>{settingsXml}</code>
              </pre>
            </div>

            <div className="space-y-4">
              <p className="font-bold text-[#2d2a26]">Pasos finales para el despliegue:</p>
              <ul className="list-disc pl-5 space-y-2 font-medium">
                <li>Crea un Personal Access Token (PAT) en GitHub con permisos de <code className="text-[#a6844a]">write:packages</code>.</li>
                <li>Reemplaza <code className="text-[#a6844a]">TU_GITHUB_TOKEN</code> por el token generado.</li>
                <li>Ejecuta <code className="text-[#a6844a]">mvn deploy</code> para subir el paquete al repositorio.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MavenDocs;
