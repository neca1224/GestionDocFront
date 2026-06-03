import { EstadisticasFiltroDTO } from './../../application/dto/estadisticas/EstadisticasFiltroDTO';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UserEstadisticaActive } from 'src/app/models/statistics/user-estadistica-active.model';
import { UserEstadisticaInactive } from 'src/app/models/statistics/user-estadistica-inactive.model';
import { User } from 'src/app/models/user/user.model';
import { UrlPaths } from 'src/app/shared/util/UrlPaths';

@Injectable({
  providedIn: 'root',
})
export class EstadisticasService {
  constructor(private http: HttpClient) {}

  /**
   * Metodo para obtener las estadísticas de administrador de los documentos por TRD
   * @returns
   */
  public getAll() {
    return this.http.get<any>(UrlPaths.API_ESTADISTICAS_DOCUMENTOSTRD);
  }

  /**
   * Metodo para obtener las estadísticas de administrador de los documentos por dependencia
   * @returns
   */
  public getDocumentosPorDependencia() {
    return this.http.get<any>(UrlPaths.API_ESTADISTICAS_DOCUMENTOSDEPENDENCIA);
  }

   /**
   * Metodo para obtener todos los usuarios activos en una lista
   * @returns
   */
  public getAllActiveUserList(dependenciaId: number) {
    const options = {
      params: new HttpParams().set('dependenciaId', dependenciaId),
    };

    return this.http.get<any>(UrlPaths.API_ESTADISTICAS_NOMBRES_USUARIOS,options);
  }

  /**
   * Metodo para obtener todas las estadiscticas con filtros y sin filtros.
   * @returns
   */

  getBandejaEntrada(filtros: EstadisticasFiltroDTO): Observable<any[]> {
    return this.http.post<any[]>(UrlPaths.API_ESTADISTICAS_OBTENER_ESTADISTICAS_ENTRADA, filtros);
  }

  /**
   * Metodo para obtener todas las que estan en entrada con filtros y sin filtros.
   * @returns
   */

  getBandejaEntradaGeneral(filtros: EstadisticasFiltroDTO): Observable<any[]> {
    return this.http.post<any[]>(UrlPaths.API_ESTADISTICAS_OBTENER_ESTADISTICAS_ENTRADA_GENERAL, filtros);
  }

  /**
   * Metodo para obtener todas las enviadas con filtros y sin filtros.
   * @returns
   */

  getBandejaEnviadosGeneral(filtros: EstadisticasFiltroDTO): Observable<any[]> {
    return this.http.post<any[]>(UrlPaths.API_ESTADISTICAS_OBTENER_ESTADISTICAS_ENVIADOS_GENERAL, filtros);
  }

  /**
   * Metodo para obtener todas las que estan en tramite con filtros y sin filtros.
   * @returns
   */

  getBandejaTramitesGeneral(filtros: EstadisticasFiltroDTO): Observable<any[]> {
    return this.http.post<any[]>(UrlPaths.API_ESTADISTICAS_OBTENER_ESTADISTICAS_TRAMITES_GENERAL, filtros);
  }

  /**
   * Metodo para obtener todas las estadiscticas con filtros y sin filtros.
   * @returns
   */

  getBandejaConsulta(filtros: EstadisticasFiltroDTO): Observable<any[]> {
    return this.http.post<any[]>(UrlPaths.API_ESTADISTICAS_OBTENER_ESTADISTICAS_CONSULTA, filtros);
  }

  /**
   * Metodo para obtener todas las estadiscticas con filtros y sin filtros.
   * @returns
   */

  getBandejaEnviados(filtros: EstadisticasFiltroDTO): Observable<any[]> {
    return this.http.post<any[]>(UrlPaths.API_ESTADISTICAS_OBTENER_ESTADISTICAS_ENVIADOS, filtros);
  }

  /**
   * Metodo para obtener todas las estadiscticas con filtros y sin filtros.
   * @returns
   */

  getBandejaTramite(filtros: EstadisticasFiltroDTO): Observable<any[]> {
    return this.http.post<any[]>(UrlPaths.API_ESTADISTICAS_OBTENER_ESTADISTICAS_TRAMITE, filtros);
  }

  /**
   * Metodo para obtener todos las dependencias activas en una lista
   *    * @param dependeciaPadre ID del usuario logeado
   * @returns
   */
  public getAllDependencias(dependenciaPadre : number):Observable<any> {

    // Configuración de los parámetros
    const options = {
      params: new HttpParams().set('dependenciaPadre', dependenciaPadre),
    };
    // Llamada HTTP GET con parámetros
    return this.http.get<any>(
      UrlPaths.API_ESTADISTICAS_NOMBRES_DEPENDENCIAS,
      options
    );
  }
  /**
   * Metodo para obtener las estadísticas de administrador de los documentos por usuario
   * @returns
   */
  public getDocumentosPorUsuario() {
    return this.http.get<any>(UrlPaths.API_ESTADISTICAS_DOCUMENTOSUSUARIO);
  }
  /**
   * Metodo para obtener las estadísticas de administrador de los documentos por usuario
   * @returns
   */
  public getDocumentosPorRadicadoUsuario() {
    return this.http.get<any>(UrlPaths.API_ESTADISTICAS_RADICADOSUSUARIO);
  }

  /**
   * Metodo para obtener las estadísticas de administrador de los usuarios activos
   * @returns
   */
  public getUsuariosActivos() {
    return this.http.get<any>(UrlPaths.API_ESTADISTICAS_USUARIOS_ACTIVOS);
  }

  /**
   * Metodo para obtener las estadísticas de administrador de los usuarios inactivos
   * @returns
   */
  public getUsuariosInactivos() {
    return this.http.get<any>(UrlPaths.API_ESTADISTICAS_USUARIOS_INACTIVOS);
  }

  /**
   * Obtiene las estadísticas del estado de los documentos de un usuario
   * @param usuarioId ID del usuario logeado
   * @returns Observable con los datos
   */
  public getEstadoDocumentosUsuario(usuarioId: number): Observable<any> {
    // Configuración de los parámetros
    const options = {
      params: new HttpParams().set('usuarioId', usuarioId),
    };
    // Llamada HTTP GET con parámetros
    return this.http.get<any>(
      UrlPaths.API_ESTADISTICAS_ESTADO_DOCUMENTO_USUARIOS,
      options
    );
  }

  /**
   * Obtiene las estadísticas detalladas del estado de los documentos de un usuario
   * @param usuarioId ID del usuario logeado
   * @returns Observable con los datos
   */
  public getEstadoDocumentosUsuarioDetail(usuarioId: number): Observable<any> {
    // Configuración de los parámetros
    const options = {
      params: new HttpParams().set('usuarioId', usuarioId),
    };
    // Llamada HTTP GET con parámetros
    return this.http.get<any>(
      UrlPaths.API_ESTADISTICAS_ESTADO_DOCUMENTO_USUARIOS_DETAIL,
      options
    );
  }

  /**
   * Obtiene las estadísticas del estado de los documentos creados por un usuario.
   * @param usuarioId ID del usuario logeado que se envía como parámetro.
   * @returns Observable<any> Devuelve un Observable con la respuesta de la API.
   */
  public getDocumentosByUsuario(usuarioId: number): Observable<any> {
    // Configuración de los parámetros HTTP para enviar el ID del usuario.
    const options = {
      params: new HttpParams().set('usuarioId', usuarioId), // Clave-valor: usuarioId.
    };
    // Realiza una petición HTTP GET con la URL configurada y los parámetros.
    return this.http.get<any>(
      UrlPaths.API_ESTADISTICAS_CANTIDAD_DOCUMENTOS_BY_USUARIO,
      options
    );
  }

  /**
   * Metodo para obtener los usuarios activos con nombre y dependencia
   * @returns
   */
  public getNombreUsuariosActivosDependencias() {
    return this.http.get<UserEstadisticaActive[]>(UrlPaths.API_USUARIOS_NOMBRE_ACTIVOS_DEPENDENCIA);
  }

  /**
  * Metodo para obtener los usuarios inactivos con nombre y dependencia
  * @returns
  */
  public getNombreUsuariosInactivosDependencias() {
    return this.http.get<UserEstadisticaInactive[]>(UrlPaths.API_USUARIOS_NOMBRE_INACTIVOS_DEPENDENCIA);
  }
}
