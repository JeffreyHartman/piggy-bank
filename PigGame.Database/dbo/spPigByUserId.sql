CREATE PROCEDURE [dbo].[spPigByUserId]
	@userId int
AS
begin
	set nocount on;

select * from Pig 
where UserId = @userId

end
