import { environment } from './../../../environments/environment';

export class UrlPaths {

  public static API_PATH = environment.authApiEndPoint;

  public static API_AUTH = this.API_PATH + '/auth';
  public static API_BIND_NONCE = this.API_AUTH + "/bind-nonce";
  public static API_REFRESH_TOKEN = this.API_AUTH + '/refresh-token';
  public static API_FORGOT_PASSWORD = this.API_AUTH + '/forgot-password';
  
  /* Login */
  public static API_LOGIN = this.API_PATH + "/login";

  /* Bandeja */
  public static API_BANDEJA_PATH = this.API_PATH + "/bandeja";
  public static API_BANDEJA_ENTRADA = this.API_BANDEJA_PATH + '/entrada';
  public static API_BANDEJA_ENTRADA_LIST = this.API_BANDEJA_PATH + '/entrada-list';
  public static API_BANDEJA_TRAMITE = this.API_BANDEJA_PATH + '/tramite';
  public static API_BANDEJA_TRAMITE_LIST = this.API_BANDEJA_PATH + '/tramite-list'
  public static API_BANDEJA_ENVIADOS = this.API_BANDEJA_PATH + '/enviados';
  public static API_BANDEJA_ENVIADOS_LIST = this.API_BANDEJA_PATH + '/enviados-list';
  public static API_BANDEJA_ENTRADA_COUNT = this.API_BANDEJA_PATH + '/entrada-count';
  public static API_BANDEJA_TRAMITE_COUNT = this.API_BANDEJA_PATH + '/tramite-count'
  public static API_BANDEJA_ENVIADOS_COUNT = this.API_BANDEJA_PATH + '/enviados-count';

  public static API_BANDEJA_CONSULTA = this.API_BANDEJA_PATH + '/consulta';

  /* Trd */
  public static API_TRD = this.API_PATH + "/trd";
  public static API_TRD_CONSULT = this.API_TRD + '/consult';
  public static API_TRD_CONSULT_TREE = this.API_TRD + '/consult-tree';
  public static API_TRD_SEARCH_ID = this.API_TRD + '/id';
  public static API_TRD_SAVE = this.API_TRD + '/save';
  public static API_TRD_UPDATE = this.API_TRD + '/update';
  public static API_TRD_DELETE = this.API_TRD + '/delete';
  public static API_TRD_SEARCH_CLA_ID = this.API_TRD + '/idCla';
  public static API_TRD_SEARCH_BY_SERIE = this.API_TRD + '/idSerie';
  public static API_TRD_CONSULT_TREE_LIST = this.API_TRD + '/consult-tree-list';
  public static API_TRD_DISABLED_V1= this.API_TRD + '/disabled-v1';
  public static API_TRD_DISABLED_V2= this.API_TRD + '/disabled-v2';

  /* Dependencia */
  public static DEPENDENCIA = this.API_PATH + '/dependencia';
  public static DEPENDENCIA_CONSULT = this.DEPENDENCIA + '/consult';
  public static DEPENDENCIA_CONSULT_TREE = this.DEPENDENCIA + '/consult-tree';
  public static DEPENDENCIA_CONSULT_TREE_NODE = this.DEPENDENCIA + '/consult-tree-node';
  public static DEPENDENCIA_SEARCH_ID = this.DEPENDENCIA + '/id';
  public static DEPENDENCIA_SEARCH_PADRE = this.DEPENDENCIA + '/padre';
  public static DEPENDENCIA_SAVE = this.DEPENDENCIA + '/save';
  public static DEPENDENCIA_UPDATE = this.DEPENDENCIA + '/update';
  public static DEPENDENCIA_DELETE = this.DEPENDENCIA + '/delete';
  public static DEPENDENCIA_VIEW = this.DEPENDENCIA + '/view';
  public static DEPENDENCIA_CONSULT_JEFE = this.DEPENDENCIA + '/consult-jefe';

  /* Clasificacion */
  public static API_CLASIFICACION = this.API_PATH + '/clasificacion';
  public static API_CLASIFICACION_CONSULT = this.API_CLASIFICACION + '/consult';
  public static API_CLASIFICACION_CONSULT_BY_TYPE = this.API_CLASIFICACION + '/type';
  public static API_CLASIFICACION_SEARCH_ID = this.API_CLASIFICACION + '/id';
  public static API_CLASIFICACION_SAVE = this.API_CLASIFICACION + '/save';
  public static API_CLASIFICACION_UPDATE = this.API_CLASIFICACION + '/update';

  /* Cargos de un usuario */
  public static API_USUARIO_CARGO = this.API_PATH + '/usuario-cargo';
  public static API_USUARIO_CARGO_CONSULT = this.API_USUARIO_CARGO + '/consult';
  public static API_USUARIO_CARGO_SEARCH_ID = this.API_USUARIO_CARGO + '/id';
  public static API_USUARIO_CARGO_CONSULT_COMBO = this.API_USUARIO_CARGO + '/consult-combo';

  /* Cargos */
  public static API_CARGO = this.API_PATH + '/cargo';
  public static API_CARGO_CONSULT = this.API_CARGO + '/consult';
  public static API_CARGO_SEARCH_ID = this.API_CARGO + '/id';
  public static API_CARGO_SAVE = this.API_CARGO + '/save';
  public static API_CARGO_UPDATE = this.API_CARGO + '/update'
  public static API_CARGO_DELETE = this.API_CARGO + '/delete';
  public static API_CARGO_FINDALL = this.API_CARGO + '/findAll';
  public static API_CARGO_VIEW = this.API_CARGO + '/view';
  public static API_CARGO_FINDBY_NOMBRE = this.API_CARGO + '/findByNombre';

  /* Trd asociados a una dependencia */
  public static API_DEPENDENCIA_TRD = this.API_PATH + "/dependencia-trd";
  public static API_DEPENDENCIA_TRD_CONSULT = this.API_DEPENDENCIA_TRD + '/consult';
  public static API_DEPENDENCIA_TRD_CONSULT_SELECTED = this.API_DEPENDENCIA_TRD + '/consult-selected';
  public static API_DEPENDENCIA_TRD_SEARCH_ID = this.API_DEPENDENCIA_TRD + '/id';
  public static API_DEPENDENCIA_TRD_SAVE = this.API_DEPENDENCIA_TRD + '/save';
  public static API_DEPENDENCIA_TRD_UPDATE = this.API_DEPENDENCIA_TRD + '/update';
  //#endregion BANDEJAS

  /* Usuarios */
  public static API_USUARIO = this.API_PATH + "/usuario";
  public static API_USUARIO_CONSULT = this.API_USUARIO + "/consult";
  public static API_USUARIO_CONSULT_ACTIVE = this.API_USUARIO + "/consult-active";
  public static API_USUARIO_CONSULT_DEPENDENCE = this.API_USUARIO + "/consult-dependence";
  public static API_USUARIO_SEARCH_ID = this.API_USUARIO + "/id";
  public static API_USUARIO_SAVE = this.API_USUARIO + "/save";
  public static API_USUARIO_UPDATE = this.API_USUARIO + "/update";
  public static API_USUARIO_UPDATE_SIGNATURE = this.API_USUARIO + "/update-signature";
  public static API_USUARIO_DELETE = this.API_USUARIO + "/delete";
  public static API_USUARIO_UPDATE_PASSWORD = this.API_USUARIO + "/update-password";
  public static API_USUARIO_CONSULT_VM = this.API_USUARIO + "/consult-usuarioVM";
  public static API_USUARIO_CONSULT_ACTIVE_LIST = this.API_USUARIO + "/consult-active-list";

  /* Grados */
  public static API_GRADO = this.API_PATH + "/grado";
  public static API_GRADO_CONSULT = this.API_GRADO + "/consult";
  public static API_GRADO_ACTIVE_CONSULT = this.API_GRADO + "/active/consult";
  public static API_GRADO_SEARCH_ID = this.API_GRADO + "/id";
  public static API_GRADO_SAVE = this.API_GRADO + "/save";
  public static API_GRADO_UPDATE = this.API_GRADO + "/update";
  public static API_GRADO_DELETE = this.API_GRADO + "/delete";

  /* Destino externo */
  public static API_DESTINO_EXTERNO = this.API_PATH + "/destino-externo";
  public static API_DESTINO_EXTERNO_CONSULT = this.API_DESTINO_EXTERNO + "/consult";
  public static API_DESTINO_EXTERNO_SEARCH_ID = this.API_DESTINO_EXTERNO + "/id";
  public static API_DESTINO_EXTERNO_SAVE = this.API_DESTINO_EXTERNO + "/save";
  public static API_DESTINO_EXTERNO_UPDATE = this.API_DESTINO_EXTERNO + "/update";
  public static API_DESTINO_EXTERNO_FINDALL = this.API_DESTINO_EXTERNO + "/findAll";
  public static API_DESTINO_EXTERNO_VIEW = this.API_DESTINO_EXTERNO + "/view";
  public static API_DESTINO_EXTERNO_DELETE = this.API_DESTINO_EXTERNO + "/delete";


  /* Tipo destino externo */
  public static API_TIPO_DESTINO_EXTERNO = this.API_PATH + "/tipo-destino-externo";
  public static API_TIPO_DESTINO_EXTERNO_CONSULT = this.API_TIPO_DESTINO_EXTERNO + "/consult";
  public static API_TIPO_DESTINO_EXTERNO_SEARCH_ID = this.API_TIPO_DESTINO_EXTERNO + "/id";
  public static API_TIPO_DESTINO_EXTERNO_SAVE = this.API_TIPO_DESTINO_EXTERNO + "/save";
  public static API_TIPO_DESTINO_EXTERNO_UPDATE = this.API_TIPO_DESTINO_EXTERNO + "/update";

  /* Rol */
  public static API_ROL = this.API_PATH + "/rol";
  public static API_ROL_CONSULT = this.API_ROL + "/consult";
  public static API_ROL_SEARCH_ID = this.API_ROL + "/id";
  public static API_ROL_SAVE = this.API_ROL + "/save";
  public static API_ROL_UPDATE = this.API_ROL + "/update";

  /* Documento */
  public static DOCUMENTO = this.API_PATH + "/documento";
  public static DOCUMENTO_SAVE = this.DOCUMENTO + "/save";
  public static DOCUMENTO_UPDATE = this.DOCUMENTO + "/update";
  public static DOCUMENTO_SEARCH_ID = this.DOCUMENTO + "/id";
  public static DOCUMENTO_VALIDATE_PREVIEW = this.DOCUMENTO + "/validate-preview";

  /* Documento Observaciones */
  public static API_DOCUMENTO_OBSERVACIONES = this.API_PATH + "/documento-observacion";
  public static API_DOCUMENTO_OBSERVACIONES_CONSULT = this.API_DOCUMENTO_OBSERVACIONES + "/consult";
  public static API_DOCUMENTO_OBSERVACIONES_SAVE = this.API_DOCUMENTO_OBSERVACIONES + '/save';

  /* Documento Usuario Firma */
  public static DOCUMENTO_USUARIO_FIRMA = this.API_PATH + "/documento-usuario-firma";
  public static DOCUMENTO_USUARIO_FIRMA_CONSULT = this.DOCUMENTO_USUARIO_FIRMA + "/consult";

  /* Documento Usuario Reviso */
  public static DOCUMENTO_USUARIO_REVISO = this.API_PATH + "/documento-usuario-reviso";
  public static DOCUMENTO_USUARIO_REVISO_CONSULT = this.DOCUMENTO_USUARIO_REVISO + "/consult";

  /* Documento Usuario Visto Bueno */
  public static DOCUMENTO_USUARIO_VISTO_BUENO = this.API_PATH + "/documento-usuario-visto-bueno";
  public static DOCUMENTO_USUARIO_VISTO_BUENO_CONSULT = this.DOCUMENTO_USUARIO_VISTO_BUENO + "/consult";

  /* Documento Adjunto */
  public static DOCUMENTO_ADJUNTO = this.API_PATH + "/documento-adjunto";
  public static DOCUMENTO_ADJUNTO_CONSULT = this.DOCUMENTO_ADJUNTO + "/consult";
  public static DOCUMENTO_ADJUNTO_DOWNLOAD = this.DOCUMENTO_ADJUNTO + "/download";
  public static DOCUMENTO_ADJUNTO_SAVE = this.DOCUMENTO_ADJUNTO + "/save";
  public static DOCUMENTO_ADJUNTO_DELETE = this.DOCUMENTO_ADJUNTO + "/delete";
  /* Usuarios Documento Fisico */
  public static API_USUARIOS_PARTICIPARON = this.API_PATH + "/usersParticipate";
  public static API_USUARIOS_PARTICIPARON_SEARCH_DOCUMENT = this.API_USUARIOS_PARTICIPARON + "/document";
  public static API_USUARIOS_PARTICIPARON_SAVE = this.API_USUARIOS_PARTICIPARON + "/save";

  /* Proceso */
  public static PROCESO = this.API_PATH + "/proceso";
  public static PROCESO_CONSULT = this.PROCESO + "/consult";
  public static PROCESO_CONSULT_LIST = this.PROCESO + "/consult-list";
  public static PROCESO_SEARCH_ID = this.PROCESO + "/id";

  /* Proceso Estado */
  public static PROCESO_ESTADO = this.API_PATH + "/proceso-estado";
  public static PROCESO_ESTADO_CONSULT = this.PROCESO_ESTADO + "/consult";
  public static PROCESO_ESTADO_SEARCH_ID = this.PROCESO_ESTADO + "/id";
  public static PROCESO_ESTADO_SEARCH_PROCESS = this.PROCESO_ESTADO + "/process";

  /* Proceso Instancia */
  public static PROCESO_INSTANCIA = this.API_PATH + "/proceso-instancia";
  public static PROCESO_INSTANCIA_SEARCH_DOCUMENT = this.PROCESO_INSTANCIA + "/document";
  public static PROCESO_INSTANCIA_BUSQUEDA_AVANZADA = this.PROCESO_INSTANCIA + "/busqueda-avanzada";
  public static PROCESO_INSTANCIA_SEARCH_ID = this.PROCESO_INSTANCIA + "/id";
  public static PROCESO_INSTANCIA_SEARCH_ASIGNED = this.PROCESO_INSTANCIA + "/documents-asigned";

  /* Proceso Instancia Historial */
  public static PROCESO_INSTANCIA_HISTORY = this.API_PATH + "/proceso-instancia-historial";
  public static PROCESO_INSTANCIA_HISTORY_SEARCH_DOCUMENT = this.PROCESO_INSTANCIA_HISTORY + "/document";

  /* Plantilla */
  public static PLANTILLA = this.API_PATH + "/plantilla";
  public static PLANTILLA_LISTA_CONSULT = this.PLANTILLA + "/consult-lista";
  public static PLANTILLA_CONSULT = this.PLANTILLA + "/consult";
  public static PLANTILLA_SEARCH_ID = this.PLANTILLA + "/id";
  public static PLANTILLA_DOWNLOAD = this.PLANTILLA + "/download";
  public static PLANTILLA_SAVE = this.PLANTILLA + "/save";
  public static PLANTILLA_UPDATE = this.PLANTILLA + "/update";
  public static PLANTILLA_DELETE = this.PLANTILLA + "/delete";
  public static PLANTILLA_VIEW = this.PLANTILLA + "/view";

  /* Categoria plantilla */
  public static CATEGORIA_PLANTILLA = this.API_PATH + "/categoria-plantilla";
  public static CATEGORIA_PLANTILLA_CONSULT = this.CATEGORIA_PLANTILLA + "/consult";
  public static CATEGORIA_PLANTILLA_SEARCH_ID = this.CATEGORIA_PLANTILLA + "/id";
  public static CATEGORIA_PLANTILLA_SAVE = this.CATEGORIA_PLANTILLA + "/save";
  public static CATEGORIA_PLANTILLA_UPDATE = this.CATEGORIA_PLANTILLA + "/update";

  /* Boton */
  public static BUTTON = this.API_PATH + "/button";
  public static BUTTON_CONSULT = this.BUTTON + "/consult";
  public static BUTTON_SEARCH_ID = this.BUTTON + "/id";
  public static BUTTON_SAVE = this.BUTTON + "/save";
  public static BUTTON_UPDATE = this.BUTTON + "/update";
  public static BUTTON_DELETE = this.BUTTON + "/delete";

  /* Gestion de los botones con los procesos */
  public static BUTTON_MANAGER = this.API_PATH + "/button-manager";
  public static BUTTON_MANAGER_CONSULT = this.BUTTON_MANAGER + "/consult";
  public static BUTTON_MANAGER_SEARCH_ID = this.BUTTON_MANAGER + "/id";
  public static BUTTON_MANAGER_SEARCH_PROCESO_ESTADO = this.BUTTON_MANAGER + "/process-state";
  public static BUTTON_MANAGER_SAVE = this.BUTTON_MANAGER + "/save";
  public static BUTTON_MANAGER_UPDATE = this.BUTTON_MANAGER + "/update";
  public static BUTTON_MANAGER_DELETE = this.BUTTON_MANAGER + "/delete";
  public static BUTTON_MANAGER_VIEW = this.BUTTON_MANAGER + "/view";

  /* Almacenamiento */
  public static STORAGE = this.API_PATH + "/storage";
  public static STORAGE_SEARCH_FILE = this.STORAGE + "/file";
  public static STORAGE_SEARCH_IMAGE = this.STORAGE + "/image";

  /* Grupo departamento */
  public static API_DEPARTAMENTO = this.API_PATH + "/departamento";
  public static API_DEPARTAMENTO_CONSULT = this.API_DEPARTAMENTO + "/consult";

  /* Grupo municipio */
  public static API_MUNICIPIO = this.API_PATH + "/municipio";
  public static API_MUNICIPIO_CONSULT = this.API_MUNICIPIO + "/consult";
  public static API_MUNICIPIO_SEARCH_ID = this.API_MUNICIPIO + "/id";

  /* Wildcard */
  public static WILDCARD = this.API_PATH + "/wildcard";
  public static WILDCARD_CONSULT = this.WILDCARD + "/consult";

  /* Clasificacion Organizacion Documental */
  public static API_CLASIFICACION_ORG_DOC = this.API_PATH + "/clasificacion-org-doc";
  public static API_CLASIFICACION_ORG_DOC_CONSULT = this.API_CLASIFICACION_ORG_DOC + "/consult";

  /* Tipo Organizacion Documental */
  public static API_TIPO_ORG_DOC = this.API_PATH + "/tipo-org-doc";
  public static API_TIPO_ORG_DOC_CONSULT = this.API_TIPO_ORG_DOC + "/consult";

  /* Organizacion Documental */
  public static API_ORGANIZACION_DOCUMENTAL = this.API_PATH + "/organizacion-documental";
  public static API_ORGANIZACION_DOCUMENTAL_SEARCH_ID = this.API_ORGANIZACION_DOCUMENTAL + "/search";
  public static API_ORGANIZACION_DOCUMENTAL_SEARCH_BY_SUBSERIE = this.API_ORGANIZACION_DOCUMENTAL + "/search-subserie";
  public static API_ORGANIZACION_DOCUMENTAL_SAVE = this.API_ORGANIZACION_DOCUMENTAL + "/save";

  /* Docs Organizacion Documental */
  public static API_DOCS_ORGANIZACION_DOCUMENTAL = this.API_PATH + "/docs-organizacion-documental";
  public static API_DOCS_ORGANIZACION_DOCUMENTAL_SEARCH_BY_ID = this.API_DOCS_ORGANIZACION_DOCUMENTAL + "/search-docs";

  /* Comunicaciones oficiales */
  public static API_COMUNICACIONES_OFICIALES = this.API_PATH + "/comunicaciones-oficiales";
  public static API_COMUNICACIONES_OFICIALES_SEARCH = this.API_COMUNICACIONES_OFICIALES + "/doc-radicado";
  public static API_COMUNICACIONES_OFICIALES_EXPORT = this.API_COMUNICACIONES_OFICIALES + "/export-communications";

  /* Estadisticas */
  public static API_ESTADISTICAS = this.API_PATH + "/estadisticas";
  public static API_ESTADISTICAS_DOCUMENTOSTRD = this.API_ESTADISTICAS + "/documentsTRD";
  public static API_ESTADISTICAS_RADICADOSUSUARIO = this.API_ESTADISTICAS + "/radicadosUsuario";
  public static API_ESTADISTICAS_DOCUMENTOSDEPENDENCIA = this.API_ESTADISTICAS + "/documentDependencia";
  public static API_ESTADISTICAS_DOCUMENTOSUSUARIO = this.API_ESTADISTICAS + "/documentsUsuario";
  public static API_ESTADISTICAS_USUARIOS_ACTIVOS = this.API_ESTADISTICAS + "/usuario";
  public static API_ESTADISTICAS_USUARIOS_INACTIVOS = this.API_ESTADISTICAS + "/usuarioInactivos";
  public static API_ESTADISTICAS_ESTADO_DOCUMENTO_USUARIOS = this.API_ESTADISTICAS + "/estadoDocumentosUsuario";
  public static API_ESTADISTICAS_ESTADO_DOCUMENTO_USUARIOS_DETAIL = this.API_ESTADISTICAS + "/estadoDocumentosUsuario/detail";
  public static API_ESTADISTICAS_CANTIDAD_DOCUMENTOS_BY_USUARIO = this.API_ESTADISTICAS + "/documentosUsuario";
  public static API_ESTADISTICAS_NOMBRES_USUARIOS = this.API_ESTADISTICAS + "/nombres";
  public static API_ESTADISTICAS_NOMBRES_DEPENDENCIAS = this.API_ESTADISTICAS + "/dependencias";
  public static API_ESTADISTICAS_OBTENER_ESTADISTICAS_ENTRADA = this.API_ESTADISTICAS + "/documentosEntrada";
  public static API_ESTADISTICAS_OBTENER_ESTADISTICAS_ENVIADOS = this.API_ESTADISTICAS + "/documentosEnviados";
  public static API_ESTADISTICAS_OBTENER_ESTADISTICAS_TRAMITE = this.API_ESTADISTICAS + "/documentosTramite";
  public static API_ESTADISTICAS_OBTENER_ESTADISTICAS_CONSULTA = this.API_ESTADISTICAS + "/documentosConsulta";
  public static API_ESTADISTICAS_OBTENER_ESTADISTICAS_ENTRADA_GENERAL = this.API_ESTADISTICAS + "/documentosEntradaGeneral";
  public static API_ESTADISTICAS_OBTENER_ESTADISTICAS_ENVIADOS_GENERAL = this.API_ESTADISTICAS + "/documentosEnviadosGeneral";
  public static API_ESTADISTICAS_OBTENER_ESTADISTICAS_TRAMITES_GENERAL = this.API_ESTADISTICAS + "/documentosTramiteGeneral";
  public static API_USUARIOS_NOMBRE_ACTIVOS_DEPENDENCIA = this.API_ESTADISTICAS + "/usuariosNombreActivosDepend";
  public static API_USUARIOS_NOMBRE_INACTIVOS_DEPENDENCIA = this.API_ESTADISTICAS + "/usuariosNombreInactivosDepend";

  /**
   * RUTAS PRIVADAS
   */
  public static PRIVATE_PATH = "/private"

  /* Private Bandejas */
  public static PRIVATE_BANDEJAS = this.PRIVATE_PATH + "/bandejas";

  /* Private Registro */
  public static PRIVATE_REGISTRO_PATH = this.PRIVATE_PATH + "/registro";

  /* Private Organizacion Documental */
  public static PRIVATE_ORGANIZACION_DOCUMENTAL = this.PRIVATE_PATH + "/organizacion-documental";

  /* Private Documento */
  public static PRIVATE_REGISTRO_DOCUMENTO = this.PRIVATE_PATH + "/documento";
  public static PRIVATE_REGISTRO_DOCUMENTO_EXTERNO = this.PRIVATE_PATH + "/documento-externo";
  public static PRIVATE_REGISTRO_DOCUMENTO_ACTA = this.PRIVATE_PATH + "/documentos-fisicos";
  public static PRIVATE_REGISTRO_DOCUMENTO_ENTRANTE = this.PRIVATE_PATH + "/documento-entrada";
  public static PRIVATE_REGISTRO_DOCUMENTO_INTERNO_MAN = this.PRIVATE_PATH + "/documento-int-man";

  /* Private Busqueda Avanzada Sigde */
  public static PRIVATE_BUSQUEDA_AVANZADA_PATH = this.PRIVATE_PATH + "/busqueda/avanzada";

  /* Private Busqueda Avanzada Orfeo */
  public static PRIVATE_BUSQUEDA_AVANZADA_ORFEO_PATH = this.PRIVATE_PATH + "/busqueda/avanzada/orfeo";

  /* Private Estadísticas */
  public static PRIVATE_ESTADISTICAS = this.PRIVATE_PATH + "/estadisticas";

  /* Private Documentacion */
  public static PRIVATE_DOCUMENTACION = this.PRIVATE_PATH + "/documentacion";

  /* Private Administracion */
  public static PRIVATE_ADMINISTRACION_PATH = this.PRIVATE_PATH + "/admin";

  /* Private Administracion Usuarios */
  public static PRIVATE_ADMINISTRACION_USUARIOS = this.PRIVATE_ADMINISTRACION_PATH + "/usuarios";

  /* Private Administracion Plantillas */
  public static PRIVATE_ADMINISTRACION_PLANTILLAS = this.PRIVATE_ADMINISTRACION_PATH + "/plantillas";

  /* Private Administracion Flujo de trabajo */
  public static PRIVATE_ADMINISTRACION_FLUJO_TRABAJO = this.PRIVATE_ADMINISTRACION_PATH + "/button-manager";

  /* Private Administracion Dependencias */
  public static PRIVATE_ADMINISTRACION_DEPENDENCIA = this.PRIVATE_ADMINISTRACION_PATH + "/dependencia";

  /* Private Administracion Documentacion */
  public static PRIVATE_ADMINISTRACION_DOCUMENTACION = this.PRIVATE_ADMINISTRACION_PATH + "/documentacion";

  /* Private Administracion Trd */
  public static PRIVATE_ADMINISTRACION_TRD = this.PRIVATE_ADMINISTRACION_PATH + "/trd";

  /* Private Administracion Destinos externos */
  public static PRIVATE_ADMINISTRACION_DESTINOS_EXTERNOS = this.PRIVATE_ADMINISTRACION_PATH + "/destinos-externos";

  /* Private Administracion Cargos */
  public static PRIVATE_ADMINISTRACION_CARGOS = this.PRIVATE_ADMINISTRACION_PATH + "/cargos";

  /* Private Administracion Grados */
  public static PRIVATE_ADMINISTRACION_GRADOS = this.PRIVATE_ADMINISTRACION_PATH + "/grados";

  /* Private Comunicacione Oficiales */
  public static PRIVATE_COMUNICACIONES_OFICIALES = this.PRIVATE_PATH + "/comunicaciones-oficiales";

  /* Recursos Multimedia */
  public static API_RECURSO_MULTIMEDIA = this.API_PATH + "/recurso-multimedia";
  public static API_RECURSO_MULTIMEDIA_CONSULT = this.API_RECURSO_MULTIMEDIA + "/consult";
  public static API_RECURSO_MULTIMEDIA_SEARCH_ID = this.API_RECURSO_MULTIMEDIA + "/search";
  public static API_RECURSO_MULTIMEDIA_DOWNLOAD = this.API_RECURSO_MULTIMEDIA + "/download";
  public static API_RECURSO_MULTIMEDIA_SAVE = this.API_RECURSO_MULTIMEDIA + "/save";
  public static API_RECURSO_MULTIMEDIA_UPDATE = this.API_RECURSO_MULTIMEDIA + "/update";
  public static API_RECURSO_MULTIMEDIA_DELETE = this.API_RECURSO_MULTIMEDIA + "/delete";

  /* Radicado - Orfeo */
  public static API_RADICADO = this.API_PATH + "/radicado";
  public static API_RADICADO_BUSQUEDA_AVANZADA = this.API_RADICADO + "/busqueda-avanzada";

  /* Historial de eventos - Orfeo */
  public static API_HISTORIAL_EVENTOS = this.API_PATH + "/historial-eventos";
  public static API_HISTORIAL_EVENTOS_CONSULT = this.API_HISTORIAL_EVENTOS + "/consult";

  /* Cache */
  public static API_CACHE = this.API_PATH + "/cache";
  public static API_CACHE_DELETE = this.API_CACHE + "/delete";

  /* Almacenamiento Orfeo */
  public static STORAGE_ORFEO = this.API_PATH + "/storage-orfeo";
  public static STORAGE_ORFEO_SEARCH_FILE = this.STORAGE_ORFEO + "/file";

  /* Usuario Favorito */
  public static API_USUARIO_FAVORITO = this.API_PATH + "/usuario-favorito";
  public static API_USUARIO_FAVORITO_CONSULT = this.API_USUARIO_FAVORITO + "/consult";
  public static API_USUARIO_FAVORITO_SAVE = this.API_USUARIO_FAVORITO + "/save";
  public static API_USUARIO_FAVORITO_DELETE = this.API_USUARIO_FAVORITO + "/delete";

  /* Api File Request */
  public static API_FILE_REQUEST = this.API_PATH + "/file-request";
  public static API_FILE_REQUEST_SEARCH_DOCUMENT = this.API_FILE_REQUEST + "/search-document";

}

