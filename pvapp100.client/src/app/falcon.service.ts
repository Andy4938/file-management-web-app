import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

import { Observable, of } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';

import { Falcon } from './falcon';

@Injectable({ providedIn: 'root' })
export class FalconService {

  private falconsUrl = 'https://localhost:7171/Falcons';  // URL to web api

  httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' })
  };

  constructor(
    private http: HttpClient) { }
    
  login(falcon: Falcon): Observable<Falcon> {
    this.http.get('https://localhost:7171/Falcons').subscribe(
      (result) => {
        //this.falcon = result[0];
        console.log(result.toString());
      },
      (error) => {
        console.error(error);
      }
    );

    //foreach (var f in falcons)

    const headers = { 'Content-Type': 'application/json' };
    const body = JSON.stringify(falcon);
    var result = this.http.post<Falcon>('https://localhost:7171/Falcons/login', { email: 'aghalhg' });
    //, { 'headers': headers });
    return result;
    //this.http.post('https://localhost:7171/Falcons/login', body, {'headers': headers})
    //  .subscribe({

    //  })
    //);
  }

  /** GET falcones from the server */
  getFalcons(): Observable<Falcon[]> {
    return this.http.get<Falcon[]>(this.falconsUrl)
      .pipe(
        catchError(this.handleError<Falcon[]>('getFalcons', []))
      );
  }

  /** GET falcon by id. Return `undefined` when id not found */
  getFalconNo404<Data>(id: number): Observable<Falcon> {
    const url = `${this.falconsUrl}/?id=${id}`;
    return this.http.get<Falcon[]>(url)
      .pipe(
        map(falcones => falcones[0]), // returns a {0|1} element array
        tap(h => {
          const outcome = h ? 'fetched' : 'did not find';
        }),
        catchError(this.handleError<Falcon>(`getFalcon id=${id}`))
      );
  }

  /** GET falcon by id. Will 404 if id not found */
  getFalcon(id: number): Observable<Falcon> {
    const url = `${this.falconsUrl}/${id}`;
    return this.http.get<Falcon>(url).pipe(
      catchError(this.handleError<Falcon>(`getFalcon id=${id}`))
    );
  }

  /* GET falcones whose name contains search term */
  searchFalcons(term: string): Observable<Falcon[]> {
    if (!term.trim()) {
      // if not search term, return empty falcon array.
      return of([]);
    }
    return this.http.get<Falcon[]>(`${this.falconsUrl}/?name=${term}`).pipe(
      catchError(this.handleError<Falcon[]>('searchFalcons', []))
    );
  }

  //////// Save methods //////////

  /** POST: add a new falcon to the server */
  addFalcon(falcon: Falcon): Observable<Falcon> {
    return this.http.post<Falcon>(this.falconsUrl, falcon, this.httpOptions).pipe(
      catchError(this.handleError<Falcon>('addFalcon'))
    );
  }

  /** DELETE: delete the falcon from the server */
  deleteFalcon(id: number): Observable<Falcon> {
    const url = `${this.falconsUrl}/${id}`;

    return this.http.delete<Falcon>(url, this.httpOptions).pipe(
       catchError(this.handleError<Falcon>('deleteFalcon'))
    );
  }

  /** PUT: update the falcon on the server */
  updateFalcon(falcon: Falcon): Observable<any> {
    return this.http.put(this.falconsUrl, falcon, this.httpOptions).pipe(
      catchError(this.handleError<any>('updateFalcon'))
    );
  }

  /**
   * Handle Http operation that failed.
   * Let the app continue.
   *
   * @param operation - name of the operation that failed
   * @param result - optional value to return as the observable result
   */
  private handleError<T>(operation = 'operation', result?: T) {
    return (error: any): Observable<T> => {

      // TODO: send the error to remote logging infrastructure
      console.error(error); // log to console instead

      // TODO: better job of transforming error for user consumption
      //this.log(`${operation} failed: ${error.message}`);

      // Let the app keep running by returning an empty result.
      return of(result as T);
    };
  }
}
