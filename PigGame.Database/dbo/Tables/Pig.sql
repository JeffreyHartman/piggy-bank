CREATE TABLE [dbo].[Pig]
(
	[Id] INT NOT NULL PRIMARY KEY IDENTITY, 
    [UserId] INT NOT NULL, 
    [FirstName] NCHAR(50) NOT NULL, 
    [LastName] NCHAR(50) NOT NULL, 
    [Svg] IMAGE NOT NULL, 
    [Size] INT NOT NULL, 
    CONSTRAINT [FK_Pig_Users] FOREIGN KEY (UserId) REFERENCES Users(Id)
)
