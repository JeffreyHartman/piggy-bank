CREATE PROCEDURE [dbo].[spTaskById]
	@Id int

AS
begin
	set nocount on

	select * 
	from Tasks
	where Tasks.Id = Id
end