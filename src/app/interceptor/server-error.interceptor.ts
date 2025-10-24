import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpResponse,
} from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, EMPTY, Observable, retry, tap } from 'rxjs';
import { environment } from '../../environments/environment.development';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { ErrorDialogComponent } from '../pages/error/error-dialog/error-dialog.component';

@Injectable({
  providedIn: 'root',
})
export class ServerErrorInterceptor implements HttpInterceptor {
  private snackBar = inject(MatSnackBar);
  private router = inject(Router);
  private readonly dialog = inject(MatDialog);

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next
      .handle(req)
      .pipe(retry(environment.RETRY))
      .pipe(
        tap((event) => {
          if (event instanceof HttpResponse) {
            if (event.body && event.body.error === true && event.body.errorMessage) {
              throw new Error(event.body.errorMessage);
            } /*else {
              this.snackBar.open('SUCCESS', 'INFO', { duration: 2000 });
            }*/
          }
        })
      )
      .pipe(
        catchError((err) => {
          this.dialog.open(ErrorDialogComponent, {
            data: err.error
          });
          return EMPTY;
        })
      );
  }
}
