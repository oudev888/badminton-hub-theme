// src/core/ports/UserRepository.ts

export interface MemberRepository {
	getMember(): Promise<API.IResponse<IMember.IMemberList[]>>;
	getMemberById(id: string): Promise<API.IResponse<IMember.IMemberList>>;
}
