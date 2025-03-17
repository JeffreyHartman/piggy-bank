CREATE PROCEDURE [dbo].[spUserById]
	@userId int
AS
begin
	set nocount on;

select * from Users
where Id = @userId

end
