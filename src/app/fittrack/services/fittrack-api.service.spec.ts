import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Member } from '../models/member.model';

@Injectable({
  providedIn: 'root'
})
export class MemberService {
  // change baseUrl if needed (e.g. include port)
  private baseUrl = '/api/members';

  constructor(private http: HttpClient) {}

  getMembers(): Observable<Member[]> {
    return this.http.get<Member[]>(this.baseUrl);
  }

  getMember(id: string): Observable<Member> {
    return this.http.get<Member>(`<span class="math-inline" data-latex="%7Bthis.baseUrl%7D%2F">{this.baseUrl}/</span>{id}`);
  }

  addMember(member: Member): Observable<Member> {
    return this.http.post<Member>(this.baseUrl, member);
  }

  updateMember(id: string, member: Member): Observable<Member> {
    return this.http.put<Member>(`<span class="math-inline" data-latex="%7Bthis.baseUrl%7D%2F">{this.baseUrl}/</span>{id}`, member);
  }

  deleteMember(id: string): Observable<void> {
    return this.http.delete<void>(`<span class="math-inline" data-latex="%7Bthis.baseUrl%7D%2F">{this.baseUrl}/</span>{id}`);
  }
}
